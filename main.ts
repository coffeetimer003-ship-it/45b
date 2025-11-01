// Lắc micro:bit → dừng
input.onGesture(Gesture.Shake, function () {
    dungLai()
})
// Nhấn nút A → rẽ trái
input.onButtonPressed(Button.A, function () {
    trai()
    basic.pause(1000)
    dungLai()
})
// Logo cảm ứng → đi thẳng
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    tien()
})
function trai () {
    pins.analogWritePin(AnalogPin.P0, 512)
    pins.analogWritePin(AnalogPin.P1, 1023)
    basic.showArrow(ArrowNames.West)
}
function phai () {
    pins.analogWritePin(AnalogPin.P0, 1023)
    pins.analogWritePin(AnalogPin.P1, 512)
    basic.showArrow(ArrowNames.East)
}
function dungLai () {
    pins.analogWritePin(AnalogPin.P0, 0)
    pins.analogWritePin(AnalogPin.P1, 0)
    basic.showIcon(IconNames.Square)
}
// Nhấn A+B → quay đầu
input.onButtonPressed(Button.AB, function () {
    lui()
    basic.pause(1500)
    dungLai()
})
// Nhấn nút B → rẽ phải
input.onButtonPressed(Button.B, function () {
    phai()
    basic.pause(1000)
    dungLai()
})
function lui () {
    pins.analogWritePin(AnalogPin.P0, 0)
    pins.analogWritePin(AnalogPin.P1, 0)
    basic.showArrow(ArrowNames.South)
}
function tien () {
    pins.analogWritePin(AnalogPin.P0, 1023)
    pins.analogWritePin(AnalogPin.P1, 1023)
    basic.showArrow(ArrowNames.North)
}
// Khi khởi động
basic.showIcon(IconNames.Happy)
