var data = [
    {
        n: 1,
        t: "Unit 1: Computer Architecture and Assembly",
        c: "Assemble and disassemble a computer system safely and identify internal hardware components.",
        v: "https://youtube.com",
        l: unitNotes[1],
        q: [
            { q: "1. Which component is the brain of the computer?", o: ["RAM", "CPU", "Hard Disk"], a: 1 },
            { q: "2. What does ESD stand for?", o: ["Electronic Device", "Electrostatic Discharge", "External Drive"], a: 1 },
            { q: "3. Which memory loses its data when power turns off?", o: ["ROM", "SSD", "RAM"], a: 2 },
            { q: "4. Which component converts AC power into DC power?", o: ["PSU", "Motherboard", "CPU"], a: 0 },
            { q: "5. What is the main circuit board inside a computer?", o: ["Heat Sink", "Motherboard", "Flash Disk"], a: 1 },
            { q: "6. Which small battery powers BIOS settings when the PC is off?", o: ["CMOS Battery", "AA Cell", "UPS"], a: 0 },
            { q: "7. Which storage drive has no moving parts and is faster than HDD?", o: ["Floppy Disk", "SSD", "CD-ROM"], a: 1 }
        ]
    },
    {
        n: 2,
        t: "Unit 2: Software Installation and Maintenance",
        c: "Install, configure, update, and maintain operating systems and application software.",
        v: "https://youtube.com",
        l: unitNotes[2],
        q: [
            { q: "1. Which firmware interface changes the boot order before OS startup?", o: ["MS Word", "BIOS / UEFI", "Task Manager"], a: 1 },
            { q: "2. Software allowing the OS to communicate with hardware is:", o: ["Malware", "Device Driver", "Spreadsheet"], a: 1 },
            { q: "3. Which Windows tool removes temporary files to free disk space?", o: ["Disk Cleanup", "Notepad", "Paint"], a: 0 },
            { q: "4. What should you do first before formatting a hard drive?", o: ["Delete drivers", "Back up important data", "Unplug RAM"], a: 1 },
            { q: "5. Which software protects a computer against viruses and malware?", o: ["Antivirus", "Compiler", "Media Player"], a: 0 },
            { q: "6. Which tool creates a bootable Windows USB drive from an ISO file?", o: ["Rufus", "Excel", "VLC"], a: 0 },
            { q: "7. Where in Windows do you check missing hardware drivers?", o: ["Device Manager", "Calculator", "Paint"], a: 0 }
        ]
    },
    {
        n: 3,
        t: "Unit 3: Word Processing & Mail Merge",
        c: "Use Mail Merge, Styles, and Section Breaks to automate professional document creation.",
        v: "https://youtube.com",
        l: unitNotes[3],
        q: [
            { q: "1. Which Mail Merge file contains the fixed text and layout?", o: ["Data Source", "Main Document", "Merge Field"], a: 1 },
            { q: "2. Which file stores variable records like Student Name and Marks?", o: ["Main Document", "Data Source", "Footer"], a: 1 },
            { q: "3. What must be applied to titles before generating an automatic Table of Contents?", o: ["Font Color", "Heading Styles", "Page Borders"], a: 1 },
            { q: "4. Which feature allows different page numbering formats in the same document?", o: ["Line Spacing", "Section Breaks", "Word Count"], a: 1 },
            { q: "5. What is a placeholder like <<Student_Name>> called in Mail Merge?", o: ["Macro", "Merge Field", "Hyperlink"], a: 1 },
            { q: "6. Under which tab in MS Word do you insert an Automatic Table of Contents?", o: ["Insert", "References", "View"], a: 1 },
            { q: "7. Which tab in MS Word contains Mail Merge tools?", o: ["Mailings", "Review", "Design"], a: 0 }
        ]
    },
    {
        n: 4,
        t: "Unit 4: Advanced Spreadsheet Functions",
        c: "Analyze student data using logical, conditional, and lookup functions in Microsoft Excel.",
        v: "https://youtube.com",
        l: unitNotes[4],
        q: [
            { q: "1. Every formula or function in Excel must begin with which symbol?", o: ["#", "=", "@"], a: 1 },
            { q: "2. Which function checks a condition and returns Pass or Fail?", o: ["SUM", "IF", "COUNT"], a: 1 },
            { q: "3. Which function counts cells that meet a specific condition?", o: ["COUNTIF", "AVERAGE", "MAX"], a: 0 },
            { q: "4. Which function searches vertically in the first column of a table?", o: ["HLOOKUP", "VLOOKUP", "TRIM"], a: 1 },
            { q: "5. What symbol creates an Absolute Cell Reference like $B$2?", o: ["%", "$", "&"], a: 1 },
            { q: "6. Which feature automatically colors cells when marks are below 50?", o: ["Conditional Formatting", "Mail Merge", "AutoSum"], a: 0 },
            { q: "7. Which function adds numbers only if they meet a given criterion?", o: ["SUMIF", "COUNT", "MIN"], a: 0 }
        ]
    },
    {
        n: 5,
        t: "Unit 5: Computer Networks and Internet",
        c: "Understand network types, topologies, IP addressing, and safe internet practices.",
        v: "https://youtube.com",
        l: unitNotes[5],
        q: [
            { q: "1. Which network type covers a single school or office building?", o: ["WAN", "LAN", "MAN"], a: 1 },
            { q: "2. Which device connects a local network to the Internet?", o: ["Scanner", "Router", "Printer"], a: 1 },
            { q: "3. What is the largest Wide Area Network (WAN) in the world?", o: ["Bluetooth", "The Internet", "Intranet"], a: 1 },
            { q: "4. What uniquely identifies a device on a network?", o: ["IP Address", "Screen Resolution", "RAM Size"], a: 0 },
            { q: "5. Which protocol is used for secure web browsing?", o: ["HTTP", "HTTPS", "FTP"], a: 1 },
            { q: "6. In which topology are all computers connected to a central switch?", o: ["Bus Topology", "Star Topology", "Ring Topology"], a: 1 },
            { q: "7. Which system translates domain names like reb.rw into IP addresses?", o: ["DNS", "USB", "BIOS"], a: 0 }
        ]
    },
    {
        n: 6,
        t: "Unit 6: Web Design Basics (HTML & CSS)",
        c: "Create structured web pages using HTML tags and style them with CSS.",
        v: "https://youtube.com",
        l: unitNotes[6],
        q: [
            { q: "1. What does HTML stand for?", o: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup"], a: 0 },
            { q: "2. Which language is used to style colors and layout of a webpage?", o: ["HTML", "CSS", "SQL"], a: 1 },
            { q: "3. Which HTML tag is used for the largest heading?", o: ["<h6>", "<head>", "<h1>"], a: 2 },
            { q: "4. Which language makes web pages interactive?", o: ["JavaScript", "CSS", "XML"], a: 0 },
            { q: "5. Which HTML tag creates a hyperlink?", o: ["<link>", "<a>", "<href>"], a: 1 },
            { q: "6. Where does all visible webpage content go in an HTML file?", o: ["Inside <head>", "Inside <body>", "Inside <title>"], a: 1 },
            { q: "7. Which attribute specifies the image file path in an <img> tag?", o: ["href", "src", "alt"], a: 1 }
        ]
    }
];
