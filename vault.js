(() => {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  function encodeBytes(bytes) {
    let binary = "";
    for (let offset = 0; offset < bytes.length; offset += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function decodeBytes(value) {
    const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(base64 + "=".repeat((4 - base64.length % 4) % 4));
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return bytes;
  }

  async function deriveKey(password, salt) {
    const material = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt, iterations: 310000, hash: "SHA-256" },
      material,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function seal(value, password) {
    if (!crypto.subtle) throw new Error("Secure encryption is unavailable in this browser.");
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(password, salt);
    const plaintext = encoder.encode(JSON.stringify(value));
    const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plaintext);
    return encodeBytes(encoder.encode(JSON.stringify({
      version: 1,
      salt: encodeBytes(salt),
      iv: encodeBytes(iv),
      data: encodeBytes(new Uint8Array(ciphertext))
    })));
  }

  async function open(payload, password) {
    if (!crypto.subtle) throw new Error("Secure encryption is unavailable in this browser.");
    const envelope = JSON.parse(decoder.decode(decodeBytes(payload)));
    if (envelope.version !== 1 || !envelope.salt || !envelope.iv || !envelope.data) {
      throw new Error("The encrypted file is incomplete or unsupported.");
    }
    const salt = decodeBytes(envelope.salt);
    const iv = decodeBytes(envelope.iv);
    const ciphertext = decodeBytes(envelope.data);
    const key = await deriveKey(password, salt);
    const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ciphertext);
    return JSON.parse(decoder.decode(plaintext));
  }

  window.PrivateVault = Object.freeze({ seal, open });
})();
