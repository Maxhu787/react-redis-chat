const messages = new mongoose.Schema(
  {name: String,}, 
  {timestamps: true}
)
module.exports = mongoose.model('messages', messages);