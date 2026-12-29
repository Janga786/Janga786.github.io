import type { Project } from "@/lib/types";
import { MEGA, FPGA, VLSI } from "@/content/repos";

export const embedded: Project = {
  slug: "embedded-hardware-systems",
  title: "Firmware, FPGA and chip design",
  dateLabel: "2025 to 2026",
  role: "Course labs and course projects at Fort Lewis College, including one board of my own design.",
  stack: "C on an ATmega2560, Verilog on a Basys 3, chip layout in Electric VLSI.",
  summary:
    "Register-level C with interrupts, an infrared serial link with checksums, a microcontroller board I designed, a heart-rate monitor on an FPGA, and an 8-bit ALU drawn by hand down to the chip layout. All of it is from courses.",
  code: [
    { label: "Microcontroller labs", href: MEGA },
    {
      label: "ADC sampler interrupts",
      href:
        `${MEGA}/blob/42d120422075e17c987b5308d27204e082bbc4f5/bare-metal-adc-sampler/src/adc_sampler/adc_sampler.ino#L103-L145`,
    },
    { label: "FPGA labs", href: FPGA },
    { label: "Chip design", href: VLSI },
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
          src: "/media/atmega-board-layout.webp",
          srcSmall: "/media/atmega-board-layout-800.webp",
          width: 1109,
          height: 693,
          alt:
            "Circuit board layout with red and blue traces. The main chip is left of center, with connectors for motors, a gyro and an ultrasonic sensor around the edges.",
          caption:
            "The finished layout in EAGLE. Red is the top copper, blue is the bottom.",
        },
        {
          kind: "image",
          src: "/media/atmega-custom-board.webp",
          srcSmall: "/media/atmega-custom-board-800.webp",
          width: 2000,
          height: 1500,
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
        "In December 2026 the assembled firmware was tested on the processor core in simulation. Simulated beats every 800 ms showed 75 BPM, and every 500 ms showed 120.",
      ],
      media: [
        {
          kind: "video",
          src: "/media/fpga-heart-rate.mp4",
          seconds: 4,
          poster: "/media/fpga-heart-rate-poster.webp",
          width: 960,
          height: 540,
          alt:
            "A Basys 3 FPGA board with a small OLED screen plugged in. The screen reads HR: 80 BPM above a nearly flat line.",
          caption: "The monitor showing 80 BPM. The sensor is out of view.",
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
        "I drew an 8-bit ALU by hand, first as a transistor schematic and then as a chip layout. It has 438 transistors in a 0.6 µm process and does AND, OR, add and subtract. The layout is about 0.87 by 0.34 mm.",
        "I built it up from gates I also drew: NAND, NOR, AND, OR, XOR, a 2-to-1 mux and a 28-transistor mirror full adder. I made a ring oscillator too.",
        "A SPICE test in December 2026 put 200 inputs through the ALU's circuit, 50 for each operation. All 200 gave the right answer, and the slowest settled in 3.7 ns.",
      ],
      media: [
        {
          kind: "image",
          src: "/media/alu-layout.webp",
          srcSmall: "/media/alu-layout-800.webp",
          width: 2274,
          height: 918,
          alt:
            "Chip layout of the 8-bit ALU: rows of small colored cells for each bit, joined by long horizontal and vertical metal wires.",
          caption:
            "The 8-bit ALU layout, drawn by hand in Electric VLSI.",
        },
        {
          kind: "image",
          src: "/media/alu-schematic.webp",
          srcSmall: "/media/alu-schematic-800.webp",
          width: 1842,
          height: 1108,
          alt:
            "Schematic of the 8-bit ALU: inputs A, B, S0 and S1 on the left feed AND, OR, adder and mux blocks that lead to the output on the right.",
          caption:
            "The ALU schematic. S1 and S0 pick the operation, and S0 also inverts B for subtraction.",
        },
        {
          kind: "image",
          src: "/media/mirror-adder-layout.webp",
          srcSmall: "/media/mirror-adder-layout-800.webp",
          width: 2116,
          height: 1088,
          alt:
            "Close-up chip layout of a one-bit full adder, with green transistor areas, pink gates, and blue and purple metal wires.",
          caption:
            "One bit of the adder: a 28-transistor mirror full adder.",
        },
        {
          kind: "image",
          src: "/media/gate-layouts.webp",
          srcSmall: "/media/gate-layouts-800.webp",
          width: 1960,
          height: 1380,
          alt:
            "Six small chip layouts labeled NAND, NOR, AND, OR, XOR and 2-to-1 mux.",
          caption:
            "The gates I drew first. Each is shown at its own scale.",
        },
      ],
      links: [
        { label: "Chip design files and ALU test", href: VLSI },
      ],
    },
    {
      id: "on-the-robots",
      heading: "The same work on robots",
      body: [
        "On the robot arm I brought up seven motors over CAN and built the loop that commands them. On the six-legged robot I designed the electrical system (Arduino Mega, 9-axis IMU, bump sensors, LiPo battery with a separate servo supply) and designed the firmware on top of open-source walking code.",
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
    "These are course labs. The PicoBlaze processor core is Xilinx's, and some support modules follow the course textbook; the repository lists what is third-party.",
    "The heart-rate monitor uses three of Digilent's files to start and drive the screen. They are not in the repository. The first number it shows, 72, is a starting value; a measured one appears at the second beat.",
    "The heart-rate number is not smoothed. In a longer recording it moved between 72 and 97 BPM within a few seconds, and I never compared it with another monitor.",
    "The chip designs were never made. The ALU test covers the schematic, not the wiring in the layout. The layout was checked against the schematic for connections, not for transistor sizes.",
  ],
  credit: [],
  seoDescription:
    "Register-level C with interrupts on an ATmega2560, an infrared serial link with checksums, a microcontroller board of my own, an FPGA heart-rate monitor and an 8-bit ALU drawn by hand down to the chip layout. Coursework.",
};
