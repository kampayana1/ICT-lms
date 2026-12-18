var unitNotes = {};

unitNotes[1] = `
<h3 style="color:#0284c7">1.1 Introduction to Computer Architecture</h3>
<p><b>Computer Architecture</b> refers to the internal design, structure, and operational relationship between hardware components. Every modern computer follows the <b>Von Neumann Architecture</b>, consisting of four main units: Input Unit, CPU, Memory Unit, and Output Unit.</p>
<h3 style="color:#0284c7">1.2 Internal Hardware Components</h3>
<ul style="margin:8px 0 14px 20px">
    <li><b>Motherboard:</b> Main printed circuit board (PCB) connecting the CPU, RAM, storage drives, PSU, and expansion cards via electrical pathways called <b>buses</b>.</li>
    <li><b>CPU (Central Processing Unit):</b> The "brain" of the computer that executes instructions via the <b>Fetch-Decode-Execute cycle</b>. Contains the <b>ALU</b> (math &amp; logic), <b>CU</b> (control unit), and <b>Registers</b>.</li>
    <li><b>RAM (Random Access Memory):</b> Primary, <b>volatile</b> memory temporarily holding active programs while powered on. Data is lost when power turns off.</li>
    <li><b>ROM &amp; BIOS/UEFI Chip:</b> <b>Non-volatile</b> memory storing startup firmware that runs <b>POST (Power-On Self-Test)</b> before loading the OS.</li>
    <li><b>CMOS Battery:</b> Small coin-cell battery (CR2032) powering the CMOS chip to retain system date, time, and BIOS settings when unplugged.</li>
    <li><b>Storage Drives (HDD vs. SSD):</b> HDDs use spinning magnetic platters (cheaper, slower), while SSDs use flash memory chips with no moving parts (much faster and durable).</li>
    <li><b>PSU (Power Supply Unit):</b> Converts high-voltage AC power (220V) into low-voltage DC power (3.3V, 5V, 12V).</li>
</ul>
<h3 style="color:#0284c7">1.3 Safety Precautions &amp; ESD Protection</h3>
<ol style="margin:8px 0 14px 20px">
    <li><b>Disconnect Power:</b> Unplug the power cable and hold the power button for 5 seconds to drain residual electricity.</li>
    <li><b>Prevent Electrostatic Discharge (ESD):</b> Static electricity from the human body can destroy microchips. Wear an <b>anti-static wrist strap</b> or touch unpainted metal on the case first.</li>
    <li><b>Handle Edges Only:</b> Hold RAM and circuit boards by their edges; never touch gold connectors.</li>
</ol>
<div style="background:#f0fdf4;padding:12px;border-left:4px solid #16a34a;margin-top:12px">
    <b>Practical Lab Activity (GS SARUHEMBE):</b> Open a desktop system unit in pairs following ESD rules, identify the CPU heat sink, RAM slots, CMOS battery, and SATA ports, then safely reassemble the case.
</div>
`;

unitNotes[2] = `
<h3 style="color:#0284c7">2.1 Classification of Computer Software</h3>
<ul style="margin:8px 0 14px 20px">
    <li><b>System Software:</b> Manages hardware and provides a platform for apps. Includes <b>Operating Systems</b> (Windows, Ubuntu Linux, macOS), <b>Device Drivers</b> (translate between OS and hardware), and <b>Utility Programs</b> (Antivirus, Disk Cleanup).</li>
    <li><b>Application Software:</b> Programs built for end-users to perform specific tasks (MS Word, MS Excel, Google Chrome, VLC).</li>
</ul>
<h3 style="color:#0284c7">2.2 Step-by-Step Operating System Installation</h3>
<ol style="margin:8px 0 14px 20px">
    <li><b>Backup Important Data:</b> Copy personal files to an external drive because formatting erases data.</li>
    <li><b>Verify Hardware Requirements:</b> Ensure the PC meets CPU, RAM, and disk space requirements.</li>
    <li><b>Create Bootable Media:</b> Use an OS <b>ISO file</b> and a tool like <b>Rufus</b> to create a bootable USB flash drive.</li>
    <li><b>Configure BIOS/UEFI Boot Order:</b> Restart the PC, press the BIOS key (F2, F12, or Del), and set USB as the 1st Boot Device.</li>
    <li><b>Partition, Format &amp; Install:</b> Select the drive partition, format it (<b>NTFS</b> for Windows, <b>ext4</b> for Linux), and complete the setup wizard.</li>
</ol>
<h3 style="color:#0284c7">2.3 Preventive Maintenance &amp; Drivers</h3>
<ul style="margin:8px 0 14px 20px">
    <li><b>Device Manager:</b> Used to check and update missing hardware drivers (marked with a yellow exclamation icon).</li>
    <li><b>Disk Cleanup:</b> Removes temporary files, system cache, and Recycle Bin contents to free up disk space.</li>
    <li><b>Disk Defragmentation vs. TRIM:</b> Reorganizes scattered files on HDDs for speed; SSDs use <b>TRIM</b> optimization instead.</li>
</ul>
<div style="background:#f0fdf4;padding:12px;border-left:4px solid #16a34a;margin-top:12px">
    <b>Practical Lab Activity (GS SARUHEMBE):</b> Press <b>Windows Key + R</b>, type <code>devmgmt.msc</code> to inspect drivers, and run <code>cleanmgr</code> (Disk Cleanup) on Drive (C:).
</div>
`;
unitNotes[3] = `
<h3 style="color:#0284c7">3.1 Mail Merge Automation</h3>
<p><b>Mail Merge</b> is an advanced word processing feature used to automatically generate personalized documents (letters, certificates, or student report cards) for many recipients at once by combining two files:</p>
<ul style="margin:8px 0 14px 20px">
    <li><b>Main Document:</b> Template file (MS Word) containing fixed text, school header, logo, and layout identical for every recipient.</li>
    <li><b>Data Source:</b> Structured table (Excel spreadsheet or Word table) storing variable records such as <i>Student_Name</i>, <i>Stream</i>, and <i>Marks</i>.</li>
    <li><b>Merge Fields:</b> Placeholders (e.g., <code>&laquo;Student_Name&raquo;</code>) inserted into the Main Document to pull data from each row of the Data Source.</li>
    <li><b>Merged Document:</b> Final combined output produced after clicking <b>Finish &amp; Merge</b>.</li>
</ul>
<h3 style="color:#0284c7">3.2 Styles &amp; Automatic Table of Contents (TOC)</h3>
<ul style="margin:8px 0 14px 20px">
    <li><b>Heading Styles:</b> Applying <b>Heading 1</b> to main chapter titles and <b>Heading 2</b> to sub-sections standardizes formatting and hierarchy.</li>
    <li><b>Automatic Table of Contents (TOC):</b> Go to <b>References &gt; Table of Contents</b> to insert a clickable TOC with exact page numbers. Click <b>Update Table</b> whenever pages change.</li>
</ul>
<h3 style="color:#0284c7">3.3 Section Breaks &amp; Advanced Page Numbering</h3>
<ul style="margin:8px 0 14px 20px">
    <li><b>Section Break (Layout &gt; Breaks &gt; Next Page):</b> Divides a document into independent sections so you can apply Roman numerals (<i>i, ii, iii</i>) on preliminary pages and Arabic numerals (<i>1, 2, 3</i>) starting from Chapter 1, or mix Portrait and Landscape pages.</li>
</ul>
<div style="background:#f0fdf4;padding:12px;border-left:4px solid #16a34a;margin-top:12px">
    <b>Practical Lab Activity (GS SARUHEMBE):</b> Create an Excel Data Source for 5 S3 students and use Mail Merge in MS Word to generate personalized Merit Certificates.
</div>
`;

unitNotes[4] = `
<h3 style="color:#0284c7">4.1 Cell Referencing (Relative vs. Absolute)</h3>
<ul style="margin:8px 0 14px 20px">
    <li><b>Relative Reference (e.g., <code>A1</code>):</b> Adjusts automatically when a formula is copied to another row or column.</li>
    <li><b>Absolute Reference (e.g., <code>$A$1</code>):</b> Uses dollar signs (<b>$</b>) to lock a specific cell so it never changes when copied (shortcut key: <b>F4</b>).</li>
</ul>
<h3 style="color:#0284c7">4.2 Logical, Conditional &amp; Lookup Functions</h3>
<p>Every formula or function in Microsoft Excel must begin with an equals sign (<b>=</b>):</p>
<ul style="margin:8px 0 14px 20px">
    <li><b>IF Function:</b> Evaluates a condition and returns one value if TRUE and another if FALSE.<br><i>Example:</i> <code>=IF(D2>=50, "Pass", "Fail")</code></li>
    <li><b>COUNTIF Function:</b> Counts cells within a range that meet a specific criterion.<br><i>Example:</i> <code>=COUNTIF(B2:B45, "S3 A")</code></li>
    <li><b>SUMIF Function:</b> Adds numeric values in a range that satisfy a given condition.<br><i>Example:</i> <code>=SUMIF(B2:B45, "S3 A", D2:D45)</code></li>
    <li><b>VLOOKUP:</b> Searches vertically in the first column of a table and returns a matching value from another column.<br><i>Syntax:</i> <code>=VLOOKUP(lookup_value, table_array, col_index_num, FALSE)</code></li>
</ul>
<h3 style="color:#0284c7">4.3 Data Validation &amp; Conditional Formatting</h3>
<ul style="margin:8px 0 14px 20px">
    <li><b>Data Validation:</b> Restricts what users can enter into a cell (e.g., allowing only whole numbers between 0 and 100 for marks).</li>
    <li><b>Conditional Formatting:</b> Automatically highlights cells with colors based on rules (e.g., coloring scores below 50 red).</li>
</ul>
<div style="background:#f0fdf4;padding:12px;border-left:4px solid #16a34a;margin-top:12px">
    <b>Practical Lab Activity (GS SARUHEMBE):</b> Build an S3 ICT Marksheet using <code>=IF()</code> for Pass/Fail remarks, <code>=COUNTIF()</code> to count passes, and Conditional Formatting for failing marks.
</div>
`;
unitNotes[5] = `
<h3 style="color:#0284c7">5.1 Computer Networks &amp; Classification</h3>
<p>A <b>Computer Network</b> connects two or more computers and devices to share data, printers, and internet access:</p>
<ul style="margin:8px 0 14px 20px">
    <li><b>PAN (Personal Area Network):</b> Covers ~10 meters around an individual (e.g., Bluetooth earphones connected to a phone).</li>
    <li><b>LAN (Local Area Network):</b> Connects computers within a single building, school computer lab, or office.</li>
    <li><b>MAN (Metropolitan Area Network):</b> Spans across a city or large university campus.</li>
    <li><b>WAN (Wide Area Network):</b> Covers countries and continents. <b>The Internet</b> is the largest global WAN.</li>
</ul>
<h3 style="color:#0284c7">5.2 Networking Hardware &amp; Topologies</h3>
<ul style="margin:8px 0 14px 20px">
    <li><b>Switch:</b> Connects multiple computers inside a LAN and forwards data packets using physical <b>MAC Addresses</b>.</li>
    <li><b>Router:</b> Connects different networks together (e.g., school LAN to the Internet) using logical <b>IP Addresses</b>.</li>
    <li><b>Star Topology:</b> All computers connect to a central Switch. Reliable and easy to troubleshoot; if one cable fails, others keep working.</li>
</ul>
<h3 style="color:#0284c7">5.3 IP Addressing, Protocols &amp; Cybersecurity</h3>
<ul style="margin:8px 0 14px 20px">
    <li><b>IP Address:</b> Unique numerical identifier assigned to every device on a network (e.g., <code>192.168.1.15</code>).</li>
    <li><b>DNS (Domain Name System):</b> Translates human-friendly domain names (like <code>reb.rw</code>) into numeric IP addresses.</li>
    <li><b>HTTPS:</b> Encrypts web traffic between your browser and a website to protect passwords and sensitive data.</li>
</ul>
<div style="background:#f0fdf4;padding:12px;border-left:4px solid #16a34a;margin-top:12px">
    <b>Practical Lab Activity (GS SARUHEMBE):</b> Open Command Prompt (<code>cmd</code>) and run <code>ipconfig</code> to inspect your local IPv4 address and Default Gateway.
</div>
`;

unitNotes[6] = `
<h3 style="color:#0284c7">6.1 Core Web Technologies</h3>
<ul style="margin:8px 0 14px 20px">
    <li><b>HTML (HyperText Markup Language):</b> Defines the structure and content of a webpage using tags (<code>&lt; &gt;</code>).</li>
    <li><b>CSS (Cascading Style Sheets):</b> Controls visual presentation including colors, fonts, spacing, borders, and layout.</li>
    <li><b>JavaScript (JS):</b> Adds interactivity and dynamic logic (such as quiz grading in this LMS).</li>
</ul>
<h3 style="color:#0284c7">6.2 Essential HTML5 Page Structure &amp; Tags</h3>
<ul style="margin:8px 0 14px 20px">
    <li><code>&lt;!DOCTYPE html&gt;</code>: Declares the document type as HTML5.</li>
    <li><code>&lt;head&gt; ... &lt;/head&gt;</code>: Holds page metadata, browser tab <code>&lt;title&gt;</code>, and CSS links.</li>
    <li><code>&lt;body&gt; ... &lt;/body&gt;</code>: Holds all visible content: <code>&lt;h1&gt;</code>–<code>&lt;h6&gt;</code> (headings), <code>&lt;p&gt;</code> (paragraphs), <code>&lt;a href="..."&gt;</code> (links), <code>&lt;img src="..."&gt;</code> (images), and <code>&lt;ul&gt;/&lt;ol&gt;</code> (lists).</li>
</ul>
<h3 style="color:#0284c7">6.3 Ways to Apply CSS</h3>
<ol style="margin:8px 0 14px 20px">
    <li><b>Inline CSS:</b> Placed inside an HTML tag using the <code>style</code> attribute (<code>&lt;h1 style="color:navy;"&gt;</code>).</li>
    <li><b>Internal CSS:</b> Placed inside a <code>&lt;style&gt;</code> tag in the <code>&lt;head&gt;</code> section.</li>
    <li><b>External CSS:</b> Saved in a separate <code>.css</code> file linked via <code>&lt;link rel="stylesheet" href="style.css"&gt;</code>.</li>
</ol>
<div style="background:#f0fdf4;padding:12px;border-left:4px solid #16a34a;margin-top:12px">
    <b>Practical Lab Activity (GS SARUHEMBE):</b> Create a file named <code>student_profile.html</code> with an <code>&lt;h1&gt;</code> heading, paragraph, list of subjects, and inline CSS colors.
</div>
`;
