exports.handler = async (event) => {
  const body = JSON.parse(event.body || "{}");
  // TODO: validate + write to DynamoDB
  console.log("Signup:", body);
  return { statusCode: 200, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }, body: JSON.stringify({ ok: true }) };
};
