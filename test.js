const json_data = `
{
  "participants": [
    {
      "name": "\\u00f0\\u009d\\u0094\\u00b8  \\u00f0\\u009d\\u0095\\u00a5"
    },
    {
      "name": "\\u00e8\\u0083\\u00a1\\u00e5\\u0087\\u00b1\\u00e7\\u00bf\\u0094"
    }
  ],
  "messages": [
    {
      "sender_name": "\\u00e8\\u0083\\u00a1\\u00e5\\u0087\\u00b1\\u00e7\\u00bf\\u0094",
      "timestamp_ms": 1699776675215,
      "content": "\\u00e6\\u008e\\u00b0",
      "is_geoblocked_for_viewer": false
    },
    {
      "sender_name": "\\u00f0\\u009d\\u0094\\u00b8  \\u00f0\\u009d\\u0095\\u00a5",
      "timestamp_ms": 1699776660061,
      "content": "\\u00e6\\u008e\\u00b0\\u00ef\\u00bc\\u008c\\u00e5\\u0085\\u0088\\u00e9\\u0096\\u0083",
      "is_geoblocked_for_viewer": false
    },
    {
      "sender_name": "\\u00e8\\u0083\\u00a1\\u00e5\\u0087\\u00b1\\u00e7\\u00bf\\u0094",
      "timestamp_ms": 1699776649643,
      "content": "\\u00e5\\u0097\\u00af",
      "is_geoblocked_for_viewer": false
    }
  ]
}
`;

const decodeUnicode = (key, value) => {
  if (typeof value === "string") {
    return value.replace(/\\u[\dA-Fa-f]{4}/g, (match) =>
      String.fromCharCode(parseInt(match.slice(2), 16)),
    );
  }
  return value;
};

const decodedData = JSON.parse(json_data, decodeUnicode);

console.log(JSON.stringify(decodedData, null, 2));
