window.DOCS = [
{id:"linux-basics",category:"Linux",level:"Beginner",read:5,featured:true,title:{th:"เริ่มต้นใช้งาน Linux",en:"Getting Started with Linux"},desc:{th:"ทำความรู้จัก Linux, distribution และคำสั่งพื้นฐานที่ควรรู้",en:"Understand Linux, distributions, and the essential commands."},updated:"2026-12-10",tags:["Linux","Ubuntu","CLI"],body:{
th:`<p>Linux เป็นระบบปฏิบัติการแบบโอเพนซอร์สที่นิยมใช้กับเซิร์ฟเวอร์ คอมพิวเตอร์ และอุปกรณ์หลากหลายชนิด จุดเด่นคือความยืดหยุ่น ความเสถียร และเครื่องมือสำหรับผู้ดูแลระบบ</p>
<h2>Linux distribution คืออะไร?</h2><p>Distribution หรือ Distro คือชุดระบบปฏิบัติการที่นำ Linux kernel มารวมกับเครื่องมือและตัวจัดการแพ็กเกจ เช่น Ubuntu, Debian และ Fedora</p>
<h2>คำสั่งพื้นฐาน</h2><p>คำสั่งเหล่านี้ใช้สำรวจระบบและจัดการไฟล์เบื้องต้น</p>
<pre><code># แสดงตำแหน่งไดเรกทอรีปัจจุบัน
pwd

# แสดงไฟล์และโฟลเดอร์
ls -lah

# ดูพื้นที่ดิสก์
df -h

# ดูข้อมูลระบบ
uname -a</code></pre>
<div class="callout"><strong>Tip</strong><p>เริ่มจากอ่านคำสั่งก่อนรันทุกครั้ง โดยเฉพาะคำสั่งที่แก้ไขหรือลบไฟล์</p></div>
<h2>โครงสร้างไดเรกทอรีที่พบบ่อย</h2><ul><li><code>/home</code> — ไฟล์ของผู้ใช้</li><li><code>/etc</code> — ไฟล์กำหนดค่าระบบ</li><li><code>/var/log</code> — ไฟล์บันทึกเหตุการณ์</li><li><code>/tmp</code> — ไฟล์ชั่วคราว</li></ul>
<h2>สรุป</h2><p>ลองใช้คำสั่งอ่านข้อมูลระบบก่อน แล้วค่อยเรียนรู้การติดตั้งแพ็กเกจและจัดการบริการในบทถัดไป</p>`,
en:`<p>Linux is an open-source operating system used on servers, computers, and many other devices. It is valued for flexibility, stability, and powerful administration tools.</p><h2>What is a Linux distribution?</h2><p>A distribution (distro) combines the Linux kernel with system utilities and package management. Popular examples include Ubuntu, Debian, and Fedora.</p><h2>Essential commands</h2><p>Use these commands to inspect your system and files.</p><pre><code># Show current directory
pwd

# List files and folders
ls -lah

# Check disk space
df -h

# Show system information
uname -a</code></pre><div class="callout"><strong>Tip</strong><p>Understand a command before running it, especially commands that modify or delete files.</p></div><h2>Common directories</h2><ul><li><code>/home</code> — user files</li><li><code>/etc</code> — system configuration</li><li><code>/var/log</code> — log files</li><li><code>/tmp</code> — temporary files</li></ul><h2>Summary</h2><p>Start with read-only commands, then move on to package and service management.</p>`}},
{id:"vps-first-steps",category:"VPS",level:"Beginner",read:7,featured:true,title:{th:"เริ่มต้นใช้งาน VPS",en:"Your First Steps with a VPS"},desc:{th:"เช็กลิสต์หลังได้รับ VPS ตั้งแต่เชื่อมต่อจนถึงตรวจสอบทรัพยากร",en:"A practical checklist after receiving a VPS, from connecting to checking resources."},updated:"2026-12-10",tags:["VPS","Ubuntu","Server"],body:{th:`<p>VPS (Virtual Private Server) คือเซิร์ฟเวอร์เสมือนที่แบ่งทรัพยากรจากเครื่องจริง เหมาะสำหรับโฮสต์เว็บไซต์ ทดลองระบบ และรันแอปพลิเคชัน</p><h2>ก่อนเริ่ม</h2><ul><li>เก็บ IP และข้อมูลเข้าสู่ระบบไว้ในที่ปลอดภัย</li><li>ตรวจสอบระบบปฏิบัติการและวันหมดอายุบริการ</li><li>ใช้รหัสผ่านที่ไม่ซ้ำ และเปิดใช้ SSH key หากรองรับ</li></ul><h2>เชื่อมต่อผ่าน SSH</h2><p>บน macOS หรือ Linux เปิด Terminal แล้วใช้คำสั่ง:</p><pre><code>ssh username@SERVER_IP</code></pre><p>แทน <code>username</code> และ <code>SERVER_IP</code> ด้วยข้อมูลของเซิร์ฟเวอร์คุณ</p><h2>ตรวจสอบทรัพยากร</h2><pre><code>uptime
free -h
df -h
top</code></pre><h2>อัปเดตระบบ</h2><p>บน Ubuntu/Debian สามารถตรวจสอบและติดตั้งอัปเดตได้ด้วย:</p><pre><code>sudo apt update
sudo apt upgrade</code></pre><div class="callout"><strong>ข้อควรระวัง</strong><p>สำรองข้อมูลก่อนเปลี่ยนแปลงระบบ และอ่านรายการแพ็กเกจที่จะถูกติดตั้งหรือถอดออกก่อนยืนยัน</p></div><h2>ขั้นตอนถัดไป</h2><p>เรียนรู้ firewall, การสำรองข้อมูล และการติดตาม log ก่อนนำบริการขึ้นใช้งานจริง</p>`,en:`<p>A VPS (Virtual Private Server) is a virtual machine with allocated resources from a physical host. It can host websites, test systems, and run applications.</p><h2>Before you begin</h2><ul><li>Store your server IP and access details securely.</li><li>Check the operating system and service expiration date.</li><li>Use a unique password and SSH keys where supported.</li></ul><h2>Connect with SSH</h2><p>On macOS or Linux, open a terminal and run:</p><pre><code>ssh username@SERVER_IP</code></pre><p>Replace the placeholders with your own server details.</p><h2>Check resources</h2><pre><code>uptime
free -h
df -h
top</code></pre><h2>Update the system</h2><p>On Ubuntu/Debian, review and install updates with:</p><pre><code>sudo apt update
sudo apt upgrade</code></pre><div class="callout"><strong>Heads up</strong><p>Back up important data and review the package changes before confirming.</p></div><h2>Next steps</h2><p>Learn about firewalls, backups, and log monitoring before deploying production services.</p>`}},
{id:"dns-explained",category:"Networking",level:"Beginner",read:6,featured:true,title:{th:"DNS ทำงานอย่างไร?",en:"How Does DNS Work?"},desc:{th:"เข้าใจระบบแปลงชื่อโดเมนให้เป็น IP Address แบบง่าย ๆ",en:"A beginner-friendly explanation of how domain names resolve to IP addresses."},updated:"2026-12-10",tags:["DNS","Networking","Internet"],body:{th:`<p>DNS (Domain Name System) เปรียบเสมือนสมุดรายชื่อของอินเทอร์เน็ต ทำหน้าที่ค้นหาข้อมูลที่เชื่อมโยงกับชื่อโดเมน เช่น IP Address</p><h2>ขั้นตอนการค้นหา DNS</h2><ol><li>อุปกรณ์ตรวจสอบ cache ในเครื่อง</li><li>ส่งคำถามไปยัง DNS resolver</li><li>Resolver ติดต่อเซิร์ฟเวอร์ DNS ที่เกี่ยวข้องหากยังไม่มีคำตอบ</li><li>ส่งผลลัพธ์กลับมาและอาจบันทึก cache ตาม TTL</li></ol><h2>Record ที่พบบ่อย</h2><ul><li><code>A</code> — ชี้โดเมนไปยัง IPv4</li><li><code>AAAA</code> — ชี้โดเมนไปยัง IPv6</li><li><code>CNAME</code> — สร้างชื่อแทนของโดเมน</li><li><code>MX</code> — ระบุเซิร์ฟเวอร์รับอีเมล</li><li><code>TXT</code> — เก็บข้อความ เช่น ข้อมูลยืนยันโดเมน</li></ul><h2>ทดลองตรวจสอบ</h2><pre><code>nslookup example.com
# หรือ
dig example.com</code></pre><p>ผลลัพธ์อาจแตกต่างตาม DNS resolver และ cache ที่ใช้งาน</p>`,en:`<p>DNS (Domain Name System) acts like the internet's address book. It looks up information associated with domain names, such as IP addresses.</p><h2>How a DNS lookup works</h2><ol><li>Your device checks its local cache.</li><li>It asks a DNS resolver.</li><li>The resolver contacts the relevant DNS servers if needed.</li><li>The answer is returned and may be cached according to its TTL.</li></ol><h2>Common record types</h2><ul><li><code>A</code> — maps a name to IPv4</li><li><code>AAAA</code> — maps a name to IPv6</li><li><code>CNAME</code> — creates an alias</li><li><code>MX</code> — identifies mail servers</li><li><code>TXT</code> — stores text such as domain verification data</li></ul><h2>Try a lookup</h2><pre><code>nslookup example.com
# or
dig example.com</code></pre><p>Results can vary depending on the resolver and its cache.</p>`}},
{id:"html-css-start",category:"Web Development",level:"Beginner",read:8,featured:false,title:{th:"พื้นฐาน HTML และ CSS",en:"HTML & CSS Fundamentals"},desc:{th:"สร้างโครงสร้างหน้าเว็บและตกแต่งด้วย CSS",en:"Build a page structure with HTML and style it with CSS."},updated:"2026-12-10",tags:["HTML","CSS","Frontend"],body:{th:`<p>HTML ใช้กำหนดโครงสร้างและความหมายของเนื้อหา ส่วน CSS ใช้ควบคุมรูปลักษณ์ เช่น สี ระยะห่าง และการจัดวาง</p><h2>ตัวอย่าง HTML</h2><pre><code>&lt;main&gt;
  &lt;h1&gt;สวัสดี ZENYA&lt;/h1&gt;
  &lt;p&gt;นี่คือเว็บไซต์แรกของฉัน&lt;/p&gt;
&lt;/main&gt;</code></pre><h2>ตัวอย่าง CSS</h2><pre><code>body {
  font-family: sans-serif;
  background: #0b0b12;
  color: white;
}
h1 { color: #a78bfa; }</code></pre><h2>แนวทางที่ดี</h2><ul><li>ใช้ semantic HTML ให้เหมาะสม</li><li>ออกแบบให้รองรับหน้าจอมือถือ</li><li>ตรวจสอบ contrast และ keyboard accessibility</li></ul>`,en:`<p>HTML defines the structure and meaning of content. CSS controls its appearance, including colors, spacing, and layout.</p><h2>HTML example</h2><pre><code>&lt;main&gt;
  &lt;h1&gt;Hello ZENYA&lt;/h1&gt;
  &lt;p&gt;This is my first website&lt;/p&gt;
&lt;/main&gt;</code></pre><h2>CSS example</h2><pre><code>body {
  font-family: sans-serif;
  background: #0b0b12;
  color: white;
}
h1 { color: #a78bfa; }</code></pre><h2>Good practices</h2><ul><li>Use semantic HTML.</li><li>Make layouts responsive.</li><li>Check contrast and keyboard accessibility.</li></ul>`}},
{id:"security-basics",category:"Cybersecurity",level:"Beginner",read:6,featured:false,title:{th:"พื้นฐานความปลอดภัยเซิร์ฟเวอร์",en:"Server Security Basics"},desc:{th:"แนวทางป้องกันพื้นฐานสำหรับผู้ดูแลระบบและเจ้าของ VPS",en:"Baseline protection practices for server owners and administrators."},updated:"2026-12-10",tags:["Security","Server","SSH"],body:{th:`<p>ความปลอดภัยของเซิร์ฟเวอร์เริ่มจากการลดความเสี่ยงพื้นฐานและดูแลระบบอย่างสม่ำเสมอ</p><h2>เช็กลิสต์พื้นฐาน</h2><ul><li>อัปเดตระบบปฏิบัติการและซอฟต์แวร์</li><li>ใช้รหัสผ่านที่ไม่ซ้ำและยาวพอ</li><li>เปิดใช้ MFA ในบัญชีผู้ให้บริการเมื่อมีให้เลือก</li><li>จำกัดสิทธิ์ผู้ใช้ตามความจำเป็น</li><li>เปิด firewall เฉพาะพอร์ตที่ต้องใช้</li><li>สำรองข้อมูลและทดสอบการกู้คืน</li><li>ตรวจสอบ log และแจ้งเตือนความผิดปกติ</li></ul><h2>หลักการ Least Privilege</h2><p>ให้แต่ละบัญชีและบริการมีสิทธิ์เท่าที่จำเป็น หลีกเลี่ยงการใช้บัญชีผู้ดูแลระบบกับงานทั่วไป</p><div class="callout"><strong>สำคัญ</strong><p>ไม่มีการตั้งค่าใดปลอดภัย 100% ควรประเมินความเสี่ยงและทบทวนมาตรการเป็นระยะ</p></div>`,en:`<p>Server security starts with reducing common risks and maintaining systems consistently.</p><h2>Baseline checklist</h2><ul><li>Keep the operating system and software updated.</li><li>Use unique, sufficiently long passwords.</li><li>Enable MFA on provider accounts where available.</li><li>Limit user privileges to what is required.</li><li>Allow only necessary firewall ports.</li><li>Back up data and test recovery.</li><li>Review logs and monitor unusual activity.</li></ul><h2>Least privilege</h2><p>Give each account and service only the permissions it needs. Avoid using administrator accounts for everyday tasks.</p><div class="callout"><strong>Important</strong><p>No configuration is perfectly secure. Review your risks and controls regularly.</p></div>`}}
];