 async function generateInvoice() {
            let { jsPDF } = window.jspdf;
            let doc = new jsPDF();

            // Collect form data
            let pdate = document.getElementById("pdate").value;
            let name = document.getElementById("name").value;
            let sname = document.getElementById("sname").value;
            let mn = document.getElementById("mn").value;
            let email = document.getElementById("email").value;
            let address = document.getElementById("address").value;
            let pname = document.getElementById("pname").value;
            let ptype = document.getElementById("ptype").value;
            let pquality = document.getElementById("pquality").value;
            let pprice = parseFloat(document.getElementById("pprice").value || 0);

            let sgst = (pprice * 8) / 100;
            let cgst = (pprice * 8) / 100;
            let total = pprice + sgst + cgst;

            document.getElementById("tprice").value = total.toFixed(2);

            // PDF content
            doc.setFontSize(18);
            doc.text("Invoice", 90, 20);

            doc.setFontSize(12);
            let y = 40;
            doc.text(`Date: ${pdate}`, 10, y);
            doc.text(`Customer Name: ${name}`, 10, y + 10);
            doc.text(`Shop Name: ${sname}`, 10, y + 20);
            doc.text(`Mobile No: ${mn}`, 10, y + 30);
            doc.text(`Email: ${email}`, 10, y + 40);
            doc.text(`Address: ${address}`, 10, y + 50);
            doc.text(`Product Name: ${pname}`, 10, y + 70);
            doc.text(`Product Type: ${ptype}`, 10, y + 80);
            doc.text(`Product Quality: ${pquality}`, 10, y + 90);
            doc.text(`Product Price: ₹${pprice.toFixed(2)}`, 10, y + 100);
            doc.text(`SGST (8%): ₹${sgst.toFixed(2)}`, 10, y + 110);
            doc.text(`CGST (8%): ₹${cgst.toFixed(2)}`, 10, y + 120);
            doc.text(`Total Amount: ₹${total.toFixed(2)}`, 10, y + 130);

            // Save PDF
            doc.save(`Invoice_${name.replace(/\s+/g, '_')}_${Date.now()}.pdf`);
        }
