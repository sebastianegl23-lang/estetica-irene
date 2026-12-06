/**
 * Estética Unisex Irene - Módulo Criptográfico, Documentos Electrónicos y Verificación de Integridad
 * Implementa SHA-256 (Web Crypto API + respaldo puro JS), Firma Digital ECDSA P-256,
 * Tokenización segura de pagos y Catálogo de Documentos/Certificación.
 */

const IreneCrypto = (() => {
  const KEYPAIR_STORAGE_KEY = 'irene_ecdsa_keypair_v1';

  // Respaldo puro en JS para SHA-256 en caso de contextos HTTP no seguros
  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    const lengthProperty = 'length';
    let i, j;
    let result = '';
    const words = [];
    const asciiBitLength = ascii[lengthProperty] * 8;

    let hash = (sha256Fallback.h = sha256Fallback.h || []);
    const k = (sha256Fallback.k = sha256Fallback.k || []);
    let primeCounter = k[lengthProperty];
    const isComposite = {};

    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }

    ascii += '\x80';
    while ((ascii[lengthProperty] % 64) - 56) ascii += '\x00';
    for (i = 0; i < ascii[lengthProperty]; i++) {
      j = ascii.charCodeAt(i);
      if (j >> 8) return '';
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words[lengthProperty]] = (asciiBitLength / maxWord) | 0;
    words[words[lengthProperty]] = asciiBitLength;

    for (j = 0; j < words[lengthProperty]; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      hash = hash.slice(0, 8);

      for (i = 0; i < 64; i++) {
        const w15 = w[i - 15],
          w2 = w[i - 2];
        const a = hash[0],
          e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }

    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? 0 : '') + b.toString(16);
      }
    }
    return result;
  }

  function canonicalize(value) {
    if (value === null || typeof value !== 'object') return value;
    if (Array.isArray(value)) return value.map(canonicalize);
    const sorted = {};
    Object.keys(value)
      .sort()
      .forEach((key) => {
        if (value[key] !== undefined) {
          sorted[key] = canonicalize(value[key]);
        }
      });
    return sorted;
  }

  function canonicalStringify(obj) {
    return JSON.stringify(canonicalize(obj));
  }

  function bufferToHex(buffer) {
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }

  function bufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  function base64ToBuffer(base64) {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
  }

  async function computeSHA256(text) {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    if (window.crypto && window.crypto.subtle) {
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
      return bufferToHex(hashBuffer);
    }
    // Fallback UTF-8 safe
    const utf8Str = unescape(encodeURIComponent(text));
    return sha256Fallback(utf8Str);
  }

  async function getOrCreateECDSAKeyPair() {
    if (!(window.crypto && window.crypto.subtle)) {
      return null;
    }

    try {
      const saved = localStorage.getItem(KEYPAIR_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const privateKey = await window.crypto.subtle.importKey(
          'jwk',
          parsed.privateJwk,
          { name: 'ECDSA', namedCurve: 'P-256' },
          true,
          ['sign']
        );
        const publicKey = await window.crypto.subtle.importKey(
          'jwk',
          parsed.publicJwk,
          { name: 'ECDSA', namedCurve: 'P-256' },
          true,
          ['verify']
        );
        return { privateKey, publicKey, publicJwk: parsed.publicJwk };
      }
    } catch (e) {
      localStorage.removeItem(KEYPAIR_STORAGE_KEY);
    }

    const keyPair = await window.crypto.subtle.generateKey(
      { name: 'ECDSA', namedCurve: 'P-256' },
      true,
      ['sign', 'verify']
    );
    const privateJwk = await window.crypto.subtle.exportKey('jwk', keyPair.privateKey);
    const publicJwk = await window.crypto.subtle.exportKey('jwk', keyPair.publicKey);
    localStorage.setItem(KEYPAIR_STORAGE_KEY, JSON.stringify({ privateJwk, publicJwk }));
    return { privateKey: keyPair.privateKey, publicKey: keyPair.publicKey, publicJwk };
  }

  async function signElectronicDocument(rawDoc) {
    const cleanDoc = canonicalize({
      ...rawDoc,
      emisor: 'Estética Unisex Irene',
      avisoValidezFiscal: rawDoc.esDocumentoFiscalSimulado
        ? 'DOCUMENTO FISCAL SIMULADO PARA PRUEBAS — SIN VALIDEZ FISCAL ANTE EL SAT'
        : 'COMPROBANTE ELECTRÓNICO DE PRUEBA — LA VERIFICACIÓN POR HASH NO SUSTITUYE UNA CERTIFICACIÓN FORMAL'
    });

    const canonicalPayload = canonicalStringify(cleanDoc);
    const hashSHA256 = await computeSHA256(canonicalPayload);

    let firmaDigital = '';
    let algoritmoFirma = 'ECDSA P-256 + SHA-256';
    let publicKeyJwk = null;
    let publicKeyFingerprint = '';

    const keyPair = await getOrCreateECDSAKeyPair();
    if (keyPair) {
      const data = new TextEncoder().encode(canonicalPayload);
      const signatureBuf = await window.crypto.subtle.sign(
        { name: 'ECDSA', hash: { name: 'SHA-256' } },
        keyPair.privateKey,
        data
      );
      firmaDigital = bufferToBase64(signatureBuf);
      publicKeyJwk = keyPair.publicJwk;
      publicKeyFingerprint = (await computeSHA256(canonicalStringify(publicKeyJwk))).slice(0, 24).toUpperCase();
    } else {
      algoritmoFirma = 'HMAC-SHA256 (Simulado de respaldo)';
      firmaDigital = btoa(await computeSHA256(`IRENE-SIGN-${hashSHA256}`));
      publicKeyFingerprint = 'LOCAL-FALLBACK-KEY';
    }

    return {
      documento: cleanDoc,
      integridad: {
        algoritmoHash: 'SHA-256',
        hashSHA256,
        algoritmoFirma,
        firmaDigital,
        huellaLlavePublica: publicKeyFingerprint,
        publicKeyJwk,
        fechaSellado: new Date().toISOString(),
        notaLegal: 'La verificación mediante hash no sustituye una certificación formal.'
      }
    };
  }

  async function verifyElectronicDocument(signedPackage) {
    if (!signedPackage || !signedPackage.documento || !signedPackage.integridad) {
      return {
        valid: false,
        hashMatches: false,
        signatureValid: false,
        reason: 'Estructura de documento electrónico inválida.'
      };
    }

    const canonicalPayload = canonicalStringify(signedPackage.documento);
    const recalculatedHash = await computeSHA256(canonicalPayload);
    const expectedHash = signedPackage.integridad.hashSHA256;
    const hashMatches = recalculatedHash === expectedHash;

    let signatureValid = false;
    const { publicKeyJwk, firmaDigital } = signedPackage.integridad;

    if (publicKeyJwk && firmaDigital && window.crypto && window.crypto.subtle) {
      try {
        const publicKey = await window.crypto.subtle.importKey(
          'jwk',
          publicKeyJwk,
          { name: 'ECDSA', namedCurve: 'P-256' },
          true,
          ['verify']
        );
        const data = new TextEncoder().encode(canonicalPayload);
        const sigBuffer = base64ToBuffer(firmaDigital);
        signatureValid = await window.crypto.subtle.verify(
          { name: 'ECDSA', hash: { name: 'SHA-256' } },
          publicKey,
          sigBuffer,
          data
        );
      } catch (e) {
        signatureValid = false;
      }
    } else if (!publicKeyJwk && firmaDigital) {
      const expectedFallbackSig = btoa(await computeSHA256(`IRENE-SIGN-${recalculatedHash}`));
      signatureValid = firmaDigital === expectedFallbackSig;
    }

    return {
      valid: hashMatches && signatureValid,
      hashMatches,
      signatureValid,
      recalculatedHash,
      expectedHash,
      reason:
        hashMatches && signatureValid
          ? 'Documento íntegro: el hash SHA-256 coincide exactamente y la firma digital ECDSA es auténtica.'
          : !hashMatches
          ? 'ALTERACIÓN DETECTADA: El contenido del documento fue modificado y su hash SHA-256 ya no coincide con el original.'
          : 'FIRMA INVÁLIDA: La firma digital criptográfica no corresponde al contenido o a la llave pública emisora.'
    };
  }

  // Enmascaramiento y tokenización segura (PCI-DSS style: nunca guardar PAN completo ni CVV)
  async function tokenizePaymentData(method, details = {}) {
    const nonce = Math.random().toString(36).substring(2, 10).toUpperCase();
    const rawRef = `${method}|${details.reference || ''}|${Date.now()}|${nonce}`;
    const digest = await computeSHA256(rawRef);

    if (method === 'Tarjeta') {
      const digits = String(details.cardNumber || '').replace(/\D/g, '');
      const last4 = digits.slice(-4) || '0000';
      return {
        metodo: 'Tarjeta de Crédito / Débito (Pago Electrónico)',
        tokenSeguro: `tok_card_${digest.slice(0, 16)}`,
        mascara: `**** **** **** ${last4}`,
        autorizacion: `AUTH-${digest.slice(16, 22).toUpperCase()}`,
        estadoPago: 'Pagado (Simulación Segura)'
      };
    }

    if (method === 'Transferencia') {
      return {
        metodo: 'Transferencia Electrónica (SPEI)',
        tokenSeguro: `tok_spei_${digest.slice(0, 16)}`,
        claveRastreo: details.speiRef || `SPEI-${digest.slice(0, 10).toUpperCase()}`,
        autorizacion: `SPEI-${digest.slice(10, 16).toUpperCase()}`,
        estadoPago: 'Transferencia Registrada (Simulación)'
      };
    }

    if (method === 'PayPal') {
      return {
        metodo: 'PayPal (Pago Electrónico)',
        tokenSeguro: `PAYID-${digest.slice(0, 18).toUpperCase()}`,
        cuentaPagador: details.paypalEmail || 'cliente.sandbox@paypal.com',
        autorizacion: `PP-${digest.slice(18, 24).toUpperCase()}`,
        estadoPago: 'Pagado vía PayPal (Sandbox Simulado)'
      };
    }

    return {
      metodo: 'Pago en Físico (En Sucursal)',
      tokenSeguro: `tok_cash_${digest.slice(0, 14)}`,
      autorizacion: `FISICO-${nonce}`,
      estadoPago: 'Pendiente de Pago al Asistir / Recoger'
    };
  }

  // Algoritmo de Luhn para validar formato real de tarjetas de prueba
  function validateLuhn(cardNumber) {
    const digits = String(cardNumber || '').replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 19) return false;
    let sum = 0;
    let shouldDouble = false;
    for (let i = digits.length - 1; i >= 0; i--) {
      let digit = parseInt(digits.charAt(i), 10);
      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      shouldDouble = !shouldDouble;
    }
    return sum % 10 === 0;
  }

  // Catálogo oficial de documentos electrónicos y mecanismos de certificación
  const ELECTRONIC_DOCS_CATALOG = [
    {
      tipo: 'Comprobante Electrónico de Cita y Pedido Unificado',
      uso: 'Acredita la reserva de horario, el estilista asignado y la compra de productos en una sola operación.',
      fiscal: false
    },
    {
      tipo: 'Cotización Electrónica Formalizada',
      uso: 'Documento informativo pre-contractual con precios unitarios, cantidades y monto total estimado.',
      fiscal: false
    },
    {
      tipo: 'Recibo Electrónico de Pago / Tokenización',
      uso: 'Respalda pagos electrónicos (Tarjeta, SPEI, PayPal) o compromisos de pago en sucursal.',
      fiscal: false
    },
    {
      tipo: 'Nota / Pre-Factura Electrónica Simulada (CFDI 4.0 de Prueba)',
      uso: 'Representación demostrativa con desglose de IVA (16%) y folio fiscal simulado.',
      fiscal: true,
      leyenda: 'SIN VALIDEZ FISCAL — Documento simulado para pruebas académicas/operativas.'
    }
  ];

  const CERTIFICATION_MECHANISMS = [
    {
      nombre: 'CSD / e.firma (FIEL) y Timbrado ante PAC autorizado (SAT)',
      alcance: 'Obligatorio en México para emitir Comprobantes Fiscales Digitales por Internet (CFDI 4.0) con validez fiscal real.'
    },
    {
      nombre: 'Constancia de Conservación NOM-151-SCFI-2016 (PSC)',
      alcance: 'Sellado digital de tiempo por un Prestador de Servicios de Certificación para otorgar fecha cierta e inalterabilidad legal a recibos y contratos.'
    },
    {
      nombre: 'Certificado Digital SSL/TLS (X.509)',
      alcance: 'Garantiza la identidad del dominio web y cifra las comunicaciones entre el cliente y el servidor (HTTPS).'
    },
    {
      nombre: 'Certificación PCI-DSS y Protocolo 3D Secure / PayPal OAuth',
      alcance: 'Requeridos por pasarelas bancarias reales para procesar pagos con tarjeta sin exponer datos sensibles.'
    }
  ];

  return {
    computeSHA256,
    canonicalStringify,
    signElectronicDocument,
    verifyElectronicDocument,
    tokenizePaymentData,
    validateLuhn,
    ELECTRONIC_DOCS_CATALOG,
    CERTIFICATION_MECHANISMS
  };
})();
