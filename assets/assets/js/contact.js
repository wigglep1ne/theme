(() => {
  const form = document.querySelector('[data-contact-form]');
  const toast = document.querySelector('.contact-toast');
  const keyBlock = document.querySelector('[data-pgp-block]');
  const copyButton = document.querySelector('[data-copy-key]');
  const encryptionCheckbox = document.getElementById('encrypt-message');
  let publicKeyPromise;
  let toastTimeout;

  if (form && toast) {
    const submitButton = form.querySelector('[data-submit-button]');

    function showToast(message, state) {
      clearTimeout(toastTimeout);
      toast.textContent = message;
      toast.dataset.state = state;
      toast.hidden = false;
      toastTimeout = setTimeout(() => { toast.hidden = true; }, 5000);
    }

    async function readPublicKey() {
      if (!publicKeyPromise) {
        publicKeyPromise = fetch(form.dataset.publicKeyUrl, { cache: 'force-cache' }).then(async (response) => {
          if (!response.ok) throw new Error(form.dataset.errorLoadKey);
          return response.text();
        });
      }
      return publicKeyPromise;
    }

    async function encryptValue(value) {
      const pgp = window.openpgp;
      if (!pgp) throw new Error(form.dataset.errorUnavailable);

      const publicKey = await pgp.readKey({ armoredKey: await readPublicKey() });
      try {
        await publicKey.getEncryptionKey();
      } catch {
        throw new Error(form.dataset.errorKeyCannotEncrypt);
      }

      return pgp.encrypt({
        message: await pgp.createMessage({ text: value }),
        encryptionKeys: publicKey,
      });
    }

    if (submitButton) {
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        submitButton.disabled = true;
        form.setAttribute('aria-busy', 'true');

        try {
          let payload = Object.fromEntries(new FormData(form));
          if (encryptionCheckbox?.checked) {
            submitButton.textContent = form.dataset.labelEncrypting;
            const encryptedPayload = { ...payload };
            const fields = (form.dataset.encryptedFields || '').split(',').filter(Boolean);
            for (const field of fields) {
              encryptedPayload[field] = await encryptValue(payload[field] || '');
            }
            payload = encryptedPayload;
          }

          submitButton.textContent = form.dataset.labelSending;
          const response = await fetch(form.action, {
            method: form.method || 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify(payload),
          });
          const responseText = await response.text();
          let result = {};
          try { result = JSON.parse(responseText); } catch { /* Keep the generic response. */ }
          if (!response.ok) throw new Error(result.message || form.dataset.errorRequest);

          form.reset();
          showToast(result.message || form.dataset.success, 'success');
        } catch (error) {
          showToast(error.message || form.dataset.errorRequest, 'error');
        } finally {
          form.removeAttribute('aria-busy');
          submitButton.disabled = false;
          submitButton.textContent = form.dataset.labelSubmit;
        }
      });
    }
  }

  if (keyBlock) {
    const keyURL = keyBlock.dataset.publicKeyUrl;
    fetch(keyURL, { cache: 'force-cache' })
      .then(async (response) => {
        if (!response.ok) throw new Error(keyBlock.dataset.loadError);
        keyBlock.textContent = (await response.text()).trim();
      })
      .catch(() => { keyBlock.textContent = keyBlock.dataset.loadError; });
  }

  if (copyButton && keyBlock) {
    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(keyBlock.textContent || '');
        copyButton.textContent = copyButton.dataset.copiedLabel;
      } catch {
        copyButton.textContent = copyButton.dataset.copyFailedLabel;
      }
    });
  }
})();
