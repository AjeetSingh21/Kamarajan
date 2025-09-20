const form = document.getElementById('donateForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const amount = e.target.amount.value;

  const res = await fetch('/create-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount })
  });
  const order = await res.json();

  const options = {
    key: window.RAZORPAY_KEY_ID,
    amount: order.amount,
    currency: order.currency,
    order_id: order.id,
    name: 'Kamarajan Scholarship',
    description: 'Donation',
    handler: function (response) {
      fetch('/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(response)
      }).then(r => r.json()).then(data => {
        window.location.href = data.ok ? '/success' : '/failure';
      });
    }
  };

  const rzp = new Razorpay(options);
  rzp.open();
});
