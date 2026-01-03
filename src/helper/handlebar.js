module.exports = {
  // Helper để so sánh bằng nhau
  eq: (a, b) => a === b,

  // Helper để tạo array các số trang cho pagination
  countPage: (total, limit) => {
    if (limit === "all" || !limit || !total) return [];
    const totalPages = Math.ceil(total / limit);
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  },
  sum: (a, b) => a + b,
  toString: (value) =>{
    if(!value) return "";
    console.log(value.toString());
    return value.toString();
  },
  json: function(context) {
    return JSON.stringify(context);
}
};
