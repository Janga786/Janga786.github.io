import type { Project } from "@/lib/types";
import { MEGA, FPGA } from "@/content/repos";

export const embedded: Project = {
  slug: "embedded-hardware-systems",
  title: "Firmware, FPGA and chip design",
  dateLabel: "2025 to 2026",
  role: "Course labs and course projects at Fort Lewis College, including one board of my own design.",
  stack: "C on an ATmega2560, Verilog on a Basys 3, SPICE.",
  summary:
    "Register-level C with interrupts, an infrared serial link with checksums, a microcontroller board I designed, and a heart-rate monitor on an FPGA. All of it is from courses.",
  code: [
    { label: "Microcontroller labs", href: MEGA },
    {
      label: "ADC sampler interrupts",
      href:
        `${MEGA}/blob/42d120422075e17c987b5308d27204e082bbc4f5/bare-metal-adc-sampler/src/adc_sampler/adc_sampler.ino#L103-L145`,
    },
    { label: "FPGA labs", href: FPGA },
  ],
  media: [],
  story: [
    {
      id: "atmega",
      heading: "Register-level C",
      context: "CE 351 Microcontrollers, grade A. ATmega2560.",
      body: [
        "I soldered and brought up the course's ATmega2560 board and built GPIO, PWM, ADC, UART and SPI drivers for it in register-level C, with timer interrupts.",
        "In the sampler, a timer interrupt fires every 25 µs and starts a conversion. The ADC interrupt waits for a trigger and then fills a 256-byte buffer. One flag says who owns the buffer: the interrupt writes only while it is set, and the main loop reads only after it clears. The timer is set for 40,000 samples a second; I have not measured its jitter.",
        "The infrared link started from a lab template. It sends messages between two boards, one bit per timer tick on a 38 kHz carrier. Each message has a source and a destination address, the text, an end marker and a checksum. A receiver rejects a message whose checksum doesn't match. There is no acknowledgement or retry.",
      ],
      figure: "sampler-flow",
      media: [
        {
          kind: "video",
          src: "/media/atmega-board-speaker.mp4",
          seconds: 12,
          poster: "/media/atmega-board-speaker-poster.webp",
          width: 720,
          height: 1280,
          alt:
            "A green microcontroller board on a desk with a small round speaker wired to it and a hand resting at its edge.",
          caption:
            "The course's ATmega2560 board with a speaker attached, from the lab that plays notes from timer interrupts.",
        },
      ],
      links: [
        {
          label: "Sampler interrupts",
          href:
            `${MEGA}/blob/42d120422075e17c987b5308d27204e082bbc4f5/bare-metal-adc-sampler/src/adc_sampler/adc_sampler.ino#L103-L145`,
        },
        { label: "All labs", href: MEGA },
      ],
    },
    {
      id: "custom-board",
      heading: "My own microcontroller board",
      context: "CE 351 course project.",
      body: [
        "My own board, separate from the course board. I did schematic capture and 2-layer PCB layout in Autodesk EAGLE, then assembled and programmed it as the controller for a self-balancing robot (MPU-6050 IMU, TB6612FNG motor driver).",
        "The EAGLE schematic and board files and the Gerbers are in the repository.",
      ],
      media: [
        {
          kind: "image",
          src: "/media/atmega-custom-board.webp",
          srcSmall: "/media/atmega-custom-board-800.webp",
          width: 1455,
          height: 1092,
          alt:
            "A green circuit board with small parts soldered on, connected to a battery pack, a round speaker, an ultrasonic sensor and a gyro module. The large square footprint in the middle is empty.",
          caption:
            "My board with its parts soldered on, in December 2025, before the main chip went on. That is the empty square in the middle.",
        },
      ],
      links: [
        { label: "Board design files", href: `${MEGA}/tree/main/custom-mega-pcb` },
      ],
    },
    {
      id: "heart-rate",
      heading: "A heart-rate monitor on an FPGA",
      context: "Basys 3 (Artix-7), Verilog and PicoBlaze assembly. CE 433 final project.",
      body: [
        "A finger sensor feeds the FPGA's analog-to-digital converter. A small processor inside the FPGA (Xilinx's PicoBlaze) times the gap between beats, works out beats per minute and draws the number and the waveform on an OLED screen. The raw samples also go to an Arduino, which plots them on a PC.",
        "In December 2026 I ran the assembled firmware on the processor core in simulation. Simulated beats every 800 ms showed 75 BPM, and every 500 ms showed 120.",
      ],
      media: [
        {
          kind: "video",
          src: "/media/fpga-heart-rate.mp4",
          seconds: 9,
          poster: "/media/fpga-heart-rate-poster.webp",
          width: 720,
          height: 406,
          alt:
            "A Basys 3 FPGA board with a small OLED screen plugged in. The screen reads HR and a number of BPM that changes.",
          caption: "The monitor reading a live pulse. The number updates at each beat.",
        },
      ],
      links: [
        { label: "Heart-rate monitor", href: `${FPGA}/tree/main/pmod-oled-system` },
      ],
    },
    {
      id: "fpga",
      heading: "FPGA logic in Verilog",
      context: "Basys 3 (Artix-7), Verilog, Vivado. CE 433 Embedded Devices, grade A.",
      body: [
        "I built an LCD driver, traffic-light state machines with a testbench, and small systems on Xilinx's PicoBlaze processor, programmed in assembly. One of them is driven only by interrupts: it counts button presses, or pulses from a function generator.",
        "One lab sends analog readings from the FPGA to an Arduino over a clocked three-wire link. I checked the link on an oscilloscope; the capture below shows the 500 Hz clock against the select line.",
      ],
      media: [
        {
          kind: "video",
          src: "/media/fpga-xadc-bridge.mp4",
          seconds: 29,
          poster: "/media/fpga-xadc-bridge-poster.webp",
          width: 720,
          height: 406,
          alt:
            "A finger in a pulse sensor next to a breadboard and a Basys 3 FPGA board, then a monitor plotting a pulse-like waveform.",
          caption:
            "XADC serial link: a finger pulse sensor as the analog source, the Basys 3 sampling it and sending each reading to an Arduino, and the received values plotted on a PC.",
        },
        {
          kind: "image",
          src: "/media/fpga-basys3-oled.webp",
          srcSmall: "/media/fpga-basys3-oled-800.webp",
          width: 1280,
          height: 960,
          alt:
            "Close-up of a Basys 3 FPGA board with a small OLED module plugged in, displaying the alphabet and digits.",
          caption: "Basys 3 driving a Pmod OLED module with a character set.",
        },
        {
          kind: "video",
          src: "/media/fpga-oled-xadc.mp4",
          seconds: 18,
          poster: "/media/fpga-oled-xadc-poster.webp",
          width: 720,
          height: 406,
          alt:
            "A Basys 3 board with lit LEDs and an OLED module, then a function generator set to a 1 Hz sine wave.",
          caption:
            "Basys 3 with the Pmod OLED module and its LEDs lit, then the function generator on the bench, set to a 1 Hz sine wave.",
        },
        {
          kind: "image",
          src: "/media/fpga-scope-sck-ss.webp",
          width: 480,
          height: 234,
          alt:
            "Oscilloscope capture with a square-wave clock on channel 1 and a slower framing signal on channel 2, reading 500.002 Hz.",
          caption: "Scope capture of the serial link: the 500 Hz clock (yellow) against the select line (blue).",
        },
      ],
      links: [
        { label: "basys3-fpga-portfolio", href: FPGA },
      ],
    },
    {
      id: "vlsi",
      heading: "Chip design",
      context: "Electric VLSI, SPICE. CE 338 Digital VLSI Design, grade A.",
      body: [
        "I designed and simulated an 8-bit ALU (438 transistors), a mirror-adder 8-bit ripple-carry adder and a ring oscillator in a 0.6 µm process.",
        "Nothing was fabricated, and there is no public repository for this part.",
      ],
    },
    {
      id: "on-the-robots",
      heading: "The same work on robots",
      body: [
        "On the robot arm I brought up seven motors over CAN and built the loop that commands them. On the six-legged robot I designed the electrical system (Arduino Mega, 9-axis IMU, bump sensors, LiPo battery with a separate servo supply) and extended the firmware.",
      ],
      links: [
        { label: "Control software for a robot arm", href: "/projects/rebot-crack-inspection/" },
        { label: "Six-legged robot", href: "/projects/hexapod-nasa-challenge/" },
      ],
    },
  ],
  results: [],
  limits: [
    "The course board used for the labs is the course's design. I soldered it, tested it and built the firmware.",
    "The public repository has the ADC sampler, the IR link, the timer-interrupt music box and the bring-up sketches for the self-balancing robot's sensors and motor driver. The SPI and SD-card labs are not in it. Some sketches started from lab templates.",
    "No demo of the board or of the balancing robot is claimed.",
    "I do not have a photo of my board with the main chip on it, and the repository has no test record of it.",
    "The schematic, board file and Gerbers in the repository are not all from the same revision. The board file there has parts placed but no routed copper; the routed copper is in the Gerbers.",
    "These are course labs. The PicoBlaze processor core is Xilinx's, and some support modules follow the course textbook; the repository lists what is third-party.",
    "The heart-rate monitor uses three of Digilent's files to start and drive the screen. They are not in the repository. The first number it shows, 72, is a starting value; a measured one appears at the second beat.",
  ],
  credit: [],
  seoDescription:
    "Register-level C with interrupts on an ATmega2560, an infrared serial link with checksums, a microcontroller board of my own, an FPGA heart-rate monitor and an ALU in SPICE. Coursework.",
};
