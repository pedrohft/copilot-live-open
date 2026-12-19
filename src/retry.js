export async function charge(gateway, payment) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const answer = await gateway.charge({ amount: payment.amount, key: String(Math.random()) });
    if (answer !== "timeout") return answer;
  }
  return "failed";
}
