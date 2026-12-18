var st = "", sm = "", done = [];

function startApp() {
    st = document.getElementById("sname").value.trim();
    if (!st) { alert("Please enter your full name!"); return; }
    sm = document.getElementById("sstream").value;
    done = [];
    document.getElementById("done").innerText = "0";
    document.getElementById("login").style.display = "none";
    document.getElementById("dash").style.display = "block";
    document.getElementById("sinfo").innerText = "Student: " + st + " (" + sm + ")";
    openUnit(0);
}

function goHome() {
    document.getElementById("dash").style.display = "none";
    document.getElementById("teacher").style.display = "none";
    document.getElementById("login").style.display = "block";
}

function showTeacher() {
    if (prompt("Enter Teacher Password (Hint: kampayana123):") === "kampayana123") {
        document.getElementById("login").style.display = "none";
        document.getElementById("teacher").style.display = "block";
        var r = JSON.parse(localStorage.getItem("s3_marks") || "[]");
        var h = "";
        for (var i = 0; i < r.length; i++) {
            h += "<tr><td>"+(i+1)+"</td><td>"+r[i].n+"</td><td>"+r[i].s+"</td><td>"+r[i].u+"</td><td>"+r[i].sc+"</td><td>"+r[i].p+"</td><td>"+r[i].d+"</td></tr>";
        }
        document.getElementById("trows").innerHTML = h || "<tr><td colspan='7'>No marks yet.</td></tr>";
    }
}

function openUnit(idx) {
    var m = "";
    for (var i = 0; i < data.length; i++) {
        var act = (i === idx) ? " active" : "";
        var ok = (done.indexOf(data[i].n) !== -1) ? " [DONE]" : "";
        m += "<button class='ubtn"+act+"' onclick='openUnit("+i+")'>Unit "+data[i].n+ok+"</button>";
    }
    document.getElementById("menu").innerHTML = m;

    var u = data[idx];
    var qh = "";
    for (var j = 0; j < u.q.length; j++) {
        qh += "<div class='qbox'><b>"+u.q[j].q+"</b><br>";
        for (var k = 0; k < u.q[j].o.length; k++) {
            qh += "<label style='display:block;margin-top:5px'><input type='radio' name='qq"+j+"' value='"+k+"'> "+u.q[j].o[k]+"</label>";
        }
        qh += "</div>";
    }

    document.getElementById("main").innerHTML =
        "<h2 style='color:#1e3a8a;margin-top:0'>"+u.t+"</h2>" +
        "<p><b>Key Competence:</b> "+u.c+"</p>" +
        "<a href='book.pdf' target='_blank' class='btn-pdf'>Open Full S3 ICT Textbook (PDF)</a>" +
        "<div style='margin:10px 0'><iframe width='100%' height='260' src='"+u.v+"' frameborder='0' allowfullscreen></iframe></div>" +
        "<div class='lesson'><b>Lesson Summary:</b><p>"+u.l+"</p></div>" +
        "<h3 style='color:#1e3a8a'>Unit "+u.n+" Assessment</h3>" + qh +
        "<button class='btn' onclick='grade("+idx+")'>Submit Assessment</button>" +
        "<div id='res' style='margin-top:15px;font-weight:bold'></div>";
}

function grade(idx) {
    var u = data[idx], sc = 0;
    for (var j = 0; j < u.q.length; j++) {
        var sel = document.querySelector("input[name='qq"+j+"']:checked");
        if (!sel) { alert("Answer all questions!"); return; }
        if (parseInt(sel.value) === u.q[j].a) sc++;
    }
    var pct = Math.round((sc / u.q.length) * 100);
    var r = JSON.parse(localStorage.getItem("s3_marks") || "[]");
    r.push({ n:st, s:sm, u:"Unit "+u.n, sc:sc+"/"+u.q.length, p:pct+"%", d:new Date().toLocaleString() });
    localStorage.setItem("s3_marks", JSON.stringify(r));

    document.getElementById("res").innerHTML = "<p style='color:"+(pct>=50?"green":"red")+"'>Saved! You scored "+sc+"/"+u.q.length+" ("+pct+"%)</p>";
    if (pct >= 50 && done.indexOf(u.n) === -1) {
        done.push(u.n);
        document.getElementById("done").innerText = done.length;
        openUnit(idx);
    }
}

function downloadExcel() {
    var r = JSON.parse(localStorage.getItem("s3_marks") || "[]");
    if (!r.length) { alert("No marks to download!"); return; }
    var csv = "No,Name,Stream,Unit,Score,Percentage,Date\n";
    for (var i = 0; i < r.length; i++) {
        csv += (i+1)+',"'+r[i].n+'","'+r[i].s+'","'+r[i].u+'","'+r[i].sc+'","'+r[i].p+'","'+r[i].d+'"\n';
    }
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], {type:"text/csv"}));
    a.download = "GS_SARUHEMBE_S3_ICT_Marks.csv";
    a.click();
}
