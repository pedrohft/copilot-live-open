export async function charge(gateway, payment) {
  const key = String(Math.random());
  for (let attempt = 1; attempt <= 3; attempt++) {
    const answer = await gateway.charge({ amount: payment.amount, key });
    if (answer !== "timeout") return answer;
  }
  return "failed";
}
