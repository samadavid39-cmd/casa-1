// Reto 1: climatizacion
// TMP36 en P1, servo en P8, rele del ventilador en P16

let temperatura = 0
let estado = 0   // 0 = ahorro, 1 = ventilacion, 2 = refrigeracion

OLED.init(128, 64)

basic.forever(function () {
    // pasar la lectura (0-1023) a milivoltios y luego a grados
    let milivoltios = pins.analogReadPin(AnalogPin.P1) * 3300 / 1023
    temperatura = (milivoltios - 500) / 10

    // cambiar de estado con un margen de 0.5 grados
    if (temperatura > 26.5) {
        estado = 2
    } else if (temperatura < 21.5) {
        estado = 0
    } else if (estado == 0 && temperatura > 22.5) {
        estado = 1
    } else if (estado == 2 && temperatura < 25.5) {
        estado = 1
    }

    OLED.clear()
    OLED.writeString("Temp: ")
    OLED.writeNum(Math.round(temperatura * 10) / 10)
    OLED.writeStringNewLine(" C")

    if (estado == 0) {
        pins.servoWritePin(AnalogPin.P8, 0)
        pins.digitalWritePin(DigitalPin.P16, 0)
        OLED.writeStringNewLine("Ahorro")
    } else if (estado == 1) {
        pins.servoWritePin(AnalogPin.P8, 90)
        pins.digitalWritePin(DigitalPin.P16, 0)
        OLED.writeStringNewLine("Ventilacion natural")
    } else {
        pins.servoWritePin(AnalogPin.P8, 0)
        pins.digitalWritePin(DigitalPin.P16, 1)
        OLED.writeStringNewLine("Refrigeracion activa")
    }

    basic.pause(1000)
})