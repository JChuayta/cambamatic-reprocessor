import type { Signatory, SigningRequest } from "../types/signing-request";

const TITULAR = 2;
const COSIGNER = 3;

export function isMissingInterview(sig: Signatory): boolean {
  return !sig.InterviewId?.trim();
}

// El servicio que genera el log a veces agrega un codeudor sin InterviewId aunque no exista.
export function isPhantomCosigner(sig: Signatory): boolean {
  return sig.SigningRepresentative === COSIGNER && isMissingInterview(sig);
}

export function hasPhantomCosigner(req: SigningRequest): boolean {
  return req.Documents.some((d) => d.SingSetting.Signatories.some(isPhantomCosigner));
}

const normalizeInterview = (sig: Signatory) => sig.InterviewId?.trim().toLowerCase() ?? "";

// Codeudor con el InterviewId del titular del mismo documento. No comparar entre documentos:
// la póliza del codeudor lo trae con SigningRepresentative 2.
export function isDuplicateCosigner(sig: Signatory, docSignatories: Signatory[]): boolean {
  if (sig.SigningRepresentative !== COSIGNER || isMissingInterview(sig)) return false;
  return docSignatories.some(
    (s) => s.SigningRepresentative === TITULAR && normalizeInterview(s) === normalizeInterview(sig)
  );
}

export function hasDuplicateCosigner(req: SigningRequest): boolean {
  return req.Documents.some((d) =>
    d.SingSetting.Signatories.some((s) => isDuplicateCosigner(s, d.SingSetting.Signatories))
  );
}

export function removePhantomCosigners(req: SigningRequest): SigningRequest {
  return {
    ...req,
    Documents: req.Documents.map((d) => ({
      ...d,
      SingSetting: {
        ...d.SingSetting,
        Signatories: d.SingSetting.Signatories.filter((s) => !isPhantomCosigner(s)),
      },
    })),
  };
}
