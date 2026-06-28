class ApiResponse {
  constructor(statusCode, message, data = null) {
    this.success = statusCode < 400;
    this.status = statusCode;
    this.message = message;
    this.data = data;
  }
}

module.exports = ApiResponse;
