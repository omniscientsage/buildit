const r = String.raw;
const soon = (id, title, cat, icon, level, cost, parts) =>
    ({ id, title, cat, icon, level, cost, parts });

const PROJECTS = [{
        id: "blind-stick",
        title: "Smart Blind Stick: ESP32 + AI",
        cat: "IoT",
        tags: ["AI", "Electronics"],
        icon: "🦯",
        level: "Intermediate",
        cost: "₹2,000–3,500",

        parts: ["ESP32", "HC-SR04", "IR sensor", "Vibration motor", "NEO-6M GPS", "OLED"],

        components: [
            ["🧠", "ESP32 development board", "Reads sensor data and controls the connected modules.", "Core"],
            ["📏", "HC-SR04 ultrasonic sensor", "Estimates distance by measuring the ultrasonic echo time.", "Core"],
            ["📳", "Vibration motor and driver", "Provides a vibration warning through a suitable driver circuit.", "Core"],
            ["🆘", "SOS push button", "Sets an emergency flag in the ESP32 program.", "Core"],
            ["🔋", "Power system", "Provides portable power. Battery and charging arrangements require teacher or technician supervision.", "Core"],
            ["👁️", "IR sensor", "An optional sensor for detecting nearby objects.", "Optional"],
            ["🛰️", "NEO-6M GPS", "Provides location information when a valid satellite fix is available.", "Optional"],
            ["🖥️", "SSD1306 OLED", "Displays information such as distance and system status.", "Optional"],
            ["🎙️", "Microphone and speaker", "Connect to the computer running the Python assistant.", "Optional"]
        ],

        wires: [
            ["HC-SR04", "VCC and GND connect to the supply and common ground. TRIG uses GPIO5. ECHO requires suitable 3.3 V level protection before reaching GPIO18."],
            ["IR sensor", "Use a module compatible with the ESP32's 3.3 V logic. Its output is read on GPIO19."],
            ["Motor driver", "GPIO23 provides a control signal to a suitable motor driver. The motor must not be powered directly from an ESP32 GPIO pin."],
            ["SOS button", "The button input is assigned to GPIO27. The program uses the internal pull-up configuration."],
            ["GPS NEO-6M", "Serial communication uses ESP32 GPIO16 and GPIO17. Check the module's voltage requirements and TX/RX labels."],
            ["OLED", "The I2C display uses GPIO21 for SDA and GPIO22 for SCL. Confirm the display voltage and address."],
            ["Power system", "Use a suitable, protected power arrangement selected and checked by a qualified supervisor. Do not connect an unverified battery or power module."]
        ],

        steps: [

            {
                t: "Introduction and working principle",
                flow: ["Sensors", "ESP32", "Vibration", "USB serial", "Python voice"],

                x: "The Smart Blind Stick is an educational prototype designed to detect certain nearby obstacles and provide feedback. The HC-SR04 measures distance using ultrasonic sound waves. Its distance estimate is calculated using: Distance (cm) = Echo time (µs) × 0.0343 ÷ 2. When an object is closer, the ESP32 can increase the vibration warning. The SOS button sets a flag in the program. The ESP32 sends readings to a connected computer, where Python handles voice interaction and the local AI connection. The core concept uses sensing, processing and feedback. GPS, IR and OLED are optional modules. This prototype is not a certified mobility aid and must never replace a white cane or other established mobility support.",

                m: "Assuming the sensor can identify every obstacle, including stairs and holes.",
                f: "The forward-facing ultrasonic sensor has limitations and cannot reliably identify drop-offs. Treat the project as an experimental obstacle-alert prototype."
            },

            {
                t: "Components required",
                show: "parts",

                x: "Identify the components before beginning the project. The ESP32 acts as the controller, the ultrasonic sensor measures distance, and the motor provides vibration feedback through a suitable driver. Optional modules can be added after the basic system has been tested. You will also need a breadboard, jumper wires and suitable tools. Component prices are approximate and depend on the supplier.",

                m: "Buying components without checking their specifications.",
                f: "Check each module's voltage, pin labels, compatibility and documentation before using it. Ask your project guide to verify the power and battery arrangement."
            },

            {
                t: "Tools required",
                flow: ["Breadboard", "Multimeter", "Wire tools", "USB data cable", "Computer"],

                x: "A breadboard is useful for initial circuit testing. A multimeter helps a trained person check voltage and continuity. A USB data cable connects the ESP32 to the computer for programming and serial communication. Software development requires Arduino IDE and Python. Soldering and battery-related work should be completed only with appropriate supervision.",

                m: "Assuming every USB cable supports data transfer.",
                f: "Use a compatible data cable. If the ESP32 does not appear as a port, check the cable, USB connection and board drivers."
            },

            {
                t: "Circuit diagram",
                show: "circuit",

                x: "This section presents a conceptual overview of the modules and their signal connections. It is not a verified construction schematic. The exact connections depend on the ESP32 board revision and the modules being used. ESP32 GPIO inputs are designed for 3.3 V logic and are not 5 V tolerant. In particular, the HC-SR04 Echo output must not be connected directly to an ESP32 input without suitable level protection. A qualified supervisor should verify the complete circuit before power is applied.",

                m: "Treating a conceptual diagram as a complete wiring plan.",
                f: "Verify the actual circuit against the component datasheets and have the connections checked by your project guide."
            },

            {
                t: "Component-by-component connections",
                show: "table",

                x: "The table identifies the intended signal assignments for the project. It is provided for understanding the system architecture, not as permission to connect components without checking their specifications. Disconnect power before inspecting or changing any connection. Confirm the pin labels on the actual modules because board layouts can differ.",

                m: "Confusing the TX and RX labels on serial modules.",
                f: "Serial communication normally connects the transmitting side of one device to the receiving side of the other. Confirm the labels and voltage compatibility using the module documentation."
            },

            {
                t: "Hardware assembly",
                flow: ["Plan", "Prototype", "Verify", "Enclose"],

                x: "The hardware assembly stage brings the tested modules together. Begin by identifying each module and checking its documentation. Review the proposed circuit with your project guide before connecting power. Test the sensing and feedback functions separately, then check how the modules work together. Only after the design has been reviewed and tested should the final enclosure be planned. Battery handling, power-converter adjustments and soldering require appropriate adult or teacher supervision.",

                m: "Powering a motor directly from an ESP32 GPIO pin.",
                f: "A GPIO pin is a control signal, not a motor power supply. Use a suitable driver designed for the motor and have the circuit verified before use."
            },

            {
                t: "ESP32 programming",
                flow: ["Read sensors", "Process data", "Control feedback", "Send readings"],

                x: "The ESP32 program reads the ultrasonic sensor, checks the optional IR input, monitors the SOS button and controls the vibration output through its driver. It also reads GPS information when the optional GPS module is connected. The program sends readings to the computer through USB serial communication. In Arduino IDE, select the correct ESP32 board and port. Install the required libraries used by the source code, including TinyGPSPlus and the Adafruit display libraries if those modules are included. Check that the installed libraries match the code version.",

                m: "Uploading code with the wrong board or serial port selected.",
                f: "Confirm the selected ESP32 board, USB port, required libraries and serial settings before uploading.",

                code: r `#include <Wire.h>
#include <Adafruit_SSD1306.h>
#include <TinyGPSPlus.h>

const int TRIG = 5;
const int ECHO = 18;
const int IR = 19;
const int MOTOR = 23;
const int SOS = 27;

Adafruit_SSD1306 oled(128, 64, &Wire, -1);
TinyGPSPlus gps;

bool hasOled = false;
bool buzz = false;
bool sosFlag = false;
bool lastBtn = HIGH;

unsigned long tRead = 0;
unsigned long tBuzz = 0;

long cm = -1;

void setup() {
    Serial.begin(115200);
    Serial2.begin(9600, SERIAL_8N1, 16, 17);

    pinMode(TRIG, OUTPUT);
    pinMode(ECHO, INPUT);
    pinMode(IR, INPUT_PULLUP);
    pinMode(MOTOR, OUTPUT);
    pinMode(SOS, INPUT_PULLUP);

    hasOled = oled.begin(SSD1306_SWITCHCAPVCC, 0x3C);
}

void loop() {
    while (Serial2.available()) {
        gps.encode(Serial2.read());
    }

    bool btn = digitalRead(SOS);

    if (lastBtn == HIGH && btn == LOW) {
        sosFlag = true;
    }

    lastBtn = btn;

    bool near = digitalRead(IR) == LOW;

    unsigned long now = millis();

    if (now - tRead >= 200) {
        tRead = now;

        digitalWrite(TRIG, LOW);
        delayMicroseconds(2);

        digitalWrite(TRIG, HIGH);
        delayMicroseconds(10);

        digitalWrite(TRIG, LOW);

        long us = pulseIn(ECHO, HIGH, 30000);
        cm = us ? us * 0.0343 / 2 : -1;

        Serial.printf(
            "{\"d\":%ld,\"ir\":%d,\"sos\":%d,"
            "\"lat\":%.6f,\"lng\":%.6f,\"fix\":%d}\n",
            cm,
            near,
            sosFlag,
            gps.location.lat(),
            gps.location.lng(),
            gps.location.isValid()
        );

        sosFlag = false;

        if (hasOled) {
            oled.clearDisplay();
            oled.setTextColor(SSD1306_WHITE);
            oled.setCursor(0, 0);
            oled.setTextSize(2);
            oled.printf("%ld cm", cm);
            oled.display();
        }
    }

    int gap = 0;

    if (near || (cm > 0 && cm < 30)) {
        gap = 80;
    } else if (cm > 0 && cm < 100) {
        gap = 250;
    } else if (cm > 0 && cm < 150) {
        gap = 600;
    }

    if (!gap) {
        buzz = false;
    } else if (now - tBuzz >= (unsigned long)gap) {
        tBuzz = now;
        buzz = !buzz;
    }

    digitalWrite(MOTOR, buzz);
}`
            },

            {
                t: "Python software setup",
                flow: ["Python 3", "Virtual environment", "Libraries"],

                x: "Python runs on the connected computer, not directly on the ESP32 in this project. It receives serial readings and provides the voice-assistant functionality. Create a virtual environment so the project's Python packages remain separate from other applications. The required packages include pyserial, SpeechRecognition, PyAudio, pyttsx3 and requests. Some audio packages may need additional operating-system dependencies.",

                m: "Installing packages into the wrong Python environment.",
                f: "Activate the project's virtual environment before installing packages and running the program.",

                code: r `python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate

pip install pyserial SpeechRecognition pyaudio pyttsx3 requests`
            },

            {
                t: "AI integration and ESP32 communication",
                flow: ["ESP32 data", "Python", "Local AI", "Voice output"],

                x: "The ESP32 sends sensor readings to the computer using USB serial communication. Python reads the incoming JSON data and handles user questions. The local AI model runs through Ollama on the computer; it does not run on the ESP32. Speech recognition in this example uses Google's online recognition service and therefore requires an internet connection. The pyttsx3 library handles speech output on the computer. The SOS flag is announced only when the Python program checks it after the user presses Enter. This code does not send an SMS, call emergency services or notify another person. GPS readings are included in the serial data whenever the ESP32 sends an update.",

                m: "Expecting the AI assistant or SOS button to work without the computer.",
                f: "The voice assistant requires the connected computer and its software. External emergency notifications require a separately designed and tested communication feature.",

                code: r `import json
import threading
import serial
import requests
import pyttsx3
import speech_recognition as sr

PORT = "COM3"  # Change to the correct serial port.

latest = {}
sos = threading.Event()
data_lock = threading.Lock()


def read_serial():
    with serial.Serial(PORT, 115200, timeout=1) as connection:
        while True:
            try:
                line = connection.readline().decode(
                    "utf-8", errors="ignore"
                ).strip()

                if not line:
                    continue

                data = json.loads(line)

                with data_lock:
                    latest.update(data)

                if data.get("sos"):
                    sos.set()

            except (ValueError, KeyError):
                continue


def say(message):
    print(message)

    engine = pyttsx3.init()
    engine.say(message)
    engine.runAndWait()


def ask(question):
    with data_lock:
        snapshot = latest.copy()

    q = question.lower()

    if "distance" in q:
        return f"{snapshot.get('d', -1)} centimetres"

    if "where" in q:
        if not snapshot.get("fix"):
            return "No GPS fix is available yet."

        return (
            f"Latitude {snapshot.get('lat')}, "
            f"longitude {snapshot.get('lng')}"
        )

    response = requests.post(
        "http://localhost:11434/api/generate",
        timeout=60,
        json={
            "model": "llama3.2",
            "stream": False,
            "prompt": "Answer in one short sentence: " + question
        }
    )

    response.raise_for_status()
    return response.json().get("response", "No response received.")


threading.Thread(target=read_serial, daemon=True).start()

recognizer = sr.Recognizer()

while True:
    input("Press Enter, then speak: ")

    if sos.is_set():
        say("SOS button was pressed.")
        sos.clear()

    try:
        with sr.Microphone() as microphone:
            audio = recognizer.listen(
                microphone,
                timeout=5,
                phrase_time_limit=8
            )

        question = recognizer.recognize_google(audio)
        say(ask(question))

    except Exception as error:
        say("Sorry, that did not work.")
        print(error)`
            },

            {
                t: "Testing and troubleshooting",
                flow: ["Power check", "Sensor check", "Feedback check", "Software check"],

                x: "Testing should be performed in a controlled environment with a supervisor. Check the sensor readings using objects placed at known distances and compare the displayed values with the measured distances. Check whether the vibration output changes as expected. Confirm that the SOS button changes the serial data. GPS testing requires suitable outdoor conditions and a valid satellite fix. Finally, check whether the Python program receives the serial data and whether voice interaction works. The prototype should not be tested as a person's primary mobility aid.",

                m: "Assuming a single successful test proves the entire system is reliable.",
                f: "Test each module separately, repeat the tests under different conditions and record any incorrect readings or failures."
            },

            {
                t: "Final assembly and demonstration",
                flow: ["Sensor placement", "Secure enclosure", "Software connection", "Demonstration"],

                x: "The final stage is to organise the verified modules into a stable prototype. Keep the sensor's field of view clear and ensure that the enclosure does not obstruct the sensor. Secure all components appropriately and have the final power arrangement checked by your project guide. During the college demonstration, explain the sensor readings, ESP32 processing, vibration feedback, serial communication and Python voice assistant. Demonstrate the SOS flag as a software feature and clearly explain its current limitations.",

                m: "Presenting the prototype as a fully reliable assistive device.",
                f: "Describe it honestly as an educational prototype. Explain its limitations and the improvements required before any real-world use."
            }
        ]
    },

    soon("irrigation", "Smart irrigation system", "IoT", "🌱", "Beginner", "₹900–1,500", ["ESP32", "Soil sensor", "Relay", "Pump"]),

    soon("home", "Home automation", "IoT", "🏠", "Intermediate", "₹1,000–2,000", ["ESP32", "Relay module"]),

    soon("robot", "Obstacle-detecting robot", "Robotics", "🤖", "Beginner", "₹1,200–2,000", ["Arduino", "HC-SR04", "Motors"]),

    soon("weather", "Weather monitoring station", "Electronics", "🌦️", "Beginner", "₹700–1,200", ["ESP32", "BME280", "OLED"]),

    soon("security", "Smart security system", "IoT", "🔒", "Intermediate", "₹900–1,800", ["ESP32", "PIR sensor", "Buzzer"])
];

const BASICS = [
    ["Electronics", "Voltage is the electrical potential difference that drives current through a circuit. Resistance limits current. Ohm's law is V = I × R."],
    ["Sensors", "Sensors detect physical conditions such as distance, light, temperature or movement and convert them into electrical signals."],
    ["Microcontrollers", "A microcontroller is a small computer that reads inputs, processes instructions and controls outputs. The ESP32 is one example."],
    ["GPIO", "General Purpose Input/Output pins are used to read digital signals or control outputs. ESP32 GPIO uses 3.3 V logic and is not 5 V tolerant."],
    ["Arduino IDE", "Arduino IDE is used to write and upload programs to supported microcontroller boards. In a typical sketch, setup() runs once and loop() repeats."],
    ["Python", "Python is used in this project on the connected computer for serial communication, speech recognition and AI interaction."],
    ["IoT", "The Internet of Things connects physical devices that collect, process or exchange data through communication networks."]
];