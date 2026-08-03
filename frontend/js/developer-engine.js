/**
 * SecurePay - Developer API Portal Engine
 * Key generation, REST API endpoint runner sandbox, and checkout widget integration snippet generator.
 */

const DeveloperEngine = (() => {
  const getApiKeys = () => {
    return JSON.parse(localStorage.getItem('sp_developer_keys') || 'null') || [
      {
        id: 'key_live_9921',
        label: 'Production E-Commerce Checkout',
        key: 'sp_live_99a8b7c6d5e4f3a2b1c0',
        environment: 'Live',
        created: '2026-05-10',
        status: 'Active'
      },
      {
        id: 'key_test_1042',
        label: 'Sandbox Testing App',
        key: 'sp_test_11223344556677889900',
        environment: 'Test',
        created: '2026-07-20',
        status: 'Active'
      }
    ];
  };

  const generateApiKey = (label, env = 'Test') => {
    const keys = getApiKeys();
    const randomHex = Array.from({length: 20}, () => Math.floor(Math.random()*16).toString(16)).join('');
    const newKey = {
      id: `key_${env.toLowerCase()}_${Math.floor(1000 + Math.random()*9000)}`,
      label: label || 'New Integration Key',
      key: `sp_${env.toLowerCase()}_${randomHex}`,
      environment: env,
      created: new Date().toISOString().split('T')[0],
      status: 'Active'
    };
    keys.unshift(newKey);
    localStorage.setItem('sp_developer_keys', JSON.stringify(keys));
    return newKey;
  };

  const revokeApiKey = (id) => {
    let keys = getApiKeys();
    keys = keys.filter(k => k.id !== id);
    localStorage.setItem('sp_developer_keys', JSON.stringify(keys));
    return keys;
  };

  const generateCheckoutSnippet = (merchantId = 'MERCHANT_8812', amount = 1000, currency = 'KES') => {
    return `<!-- SecurePay Checkout Integration Widget -->
<script src="https://cdn.securepay.co.ke/v1/checkout.js"></script>
<button id="securepay-button" class="sp-checkout-btn">
  Pay KES ${amount} with SecurePay 💳
</button>
<script>
  SecurePay.init({
    publicKey: "sp_live_99a8b7c6d5e4f3a2b1c0",
    merchantId: "${merchantId}",
    amount: ${amount},
    currency: "${currency}",
    onSuccess: function(res) {
      console.log("Payment completed! Signature:", res.signature);
      alert("Payment successful! Reference: " + res.transactionId);
    },
    onCancel: function() {
      console.log("Payment canceled by user");
    }
  });
</script>`;
  };

  return {
    getApiKeys,
    generateApiKey,
    revokeApiKey,
    generateCheckoutSnippet
  };
})();
