enum RadioMessage {
    down10 = 35095,
    right_10 = 39054,
    up10 = 49250,
    message1 = 49434
}
input.onButtonPressed(Button.A, function () {
    radio.sendMessage(RadioMessage.down10)
})
radio.onReceivedMessage(RadioMessage.down10, function () {
    Kitronik_Move_Motor.move(Kitronik_Move_Motor.DriveDirections.Forward, 30)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendMessage(RadioMessage.up10)
})
radio.onReceivedMessage(RadioMessage.right_10, function () {
    Kitronik_Move_Motor.move(Kitronik_Move_Motor.DriveDirections.Reverse, 25)
})
input.onButtonPressed(Button.B, function () {
    radio.sendMessage(RadioMessage.right_10)
})
radio.onReceivedMessage(RadioMessage.up10, function () {
    Kitronik_Move_Motor.spin(Kitronik_Move_Motor.SpinDirections.Left, 0)
})
radio.setTransmitPower(10)
basic.showString("GO")
basic.forever(function () {
    if (Kitronik_Move_Motor.measure() < 10) {
        Kitronik_Move_Motor.stop()
    }
})
