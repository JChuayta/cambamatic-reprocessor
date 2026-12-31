// Códigos: DocumentTypeFromDocumentLibrary (crm y signaturedigital).
export const DOCUMENT_NAMES: Record<string, string> = {
  "3": "POLIZA DE SEGURO LBC",
  "4": "ACUERDO DE CONDICIONES DE CREDITO",
  "5": "TABLA DE AMORTIZACION",
  "6": "RESOLUCION DE CREDITO",
  "10": "CONTRATO Individual",
  "12": "CONTRATO sector productivo",
  "14": "AUTORIZACION DE CANCELACION",
  "16": "FORMULARIO DE SOLICITUD DIGICERT",
  "17": "CONTRATO DE REGLAMENTO Individual",
  "18": "CONTRATO DE REGLAMENTO sector productivo",
  "19": "TERMINOS Y CONDICIONES",
  "34": "CONTRATO DE DIFERIMIENTO",
  "42": "SOLICITUD DE SEGURO DE VIDA",
  "43": "AUTORIZACION DE DEBITO - SEGURO",
  "44": "CERTIFICADO DE COBERTURA INDIVIDUAL - SEGURO",
  "45": "AUTORIZACION DE CANCELACION - SEGURO",
  "46": "CERTIFICADO DE AFILIACION AL SEGURO (refinanciado)",
  "51": "CONTRATO OBL sector productivo",
  "52": "CONTRATO OBL Individual",
  "53": "HOJA DE CONTROL DE LINEA DE CREDITO",
  "54": "INFORME DE OPERACION BAJO LINEA",
  "56": "COMPROMISO DE TRANSPARENCIA",
};

export const PARTICIPANT_LABELS: Record<number, string> = {
  0: "Firma Representante",
  2: "Firma Titular",
  3: "Firma Codeudor",
  4: "Firma Corporativo",
};

export const CHANNEL_NAMES: Record<number, string> = {
  0: "Otro",
  1: "Pagos",
  2: "Créditos",
  3: "Ahorros",
  4: "Originación",
};

export const FLOW_NAMES: Record<number, string> = {
  0: "Préstamo",
  1: "Reglamento",
  2: "Pago",
  3: "Ahorro",
  4: "Plazo fijo",
  5: "Cartera Altoke",
};

export const API_BASE = "/api/reprocess";
