const messageStyle = message.type === 'receive'
  ? (!previousMessage || previousMessage.type === 'sent'
    ? styleWithTheme.messageReceiveFirst
    : (!nextMessage || nextMessage.type === 'sent'
      ? styleWithTheme.messageReceiveLast
      : styleWithTheme.messageReceive))
  : (!previousMessage || previousMessage.type === 'receive'
    ? styleWithTheme.messageSentFirst
    : (!nextMessage || nextMessage.type === 'receive'
      ? styleWithTheme.messageSentLast
      : styleWithTheme.messageSent));