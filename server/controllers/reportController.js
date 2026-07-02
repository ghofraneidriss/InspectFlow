const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

exports.generatePdf = (req, res) => {

    const {
        reference,
        title,
        clientName,
        clientContact,
        address,
        date,
        price,
        type,
        status
    } = req.body;

    // Create folder if it doesn't exist
    const uploadDir = path.join(__dirname, "../uploads");

    if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
    }

    const fileName = `devis-${reference || Date.now()}.pdf`;
    const filePath = path.join(uploadDir, fileName);

    const doc = new PDFDocument({ margin: 50 });
    const stream = fs.createWriteStream(filePath);

    // Handle stream errors
    stream.on("error", (err) => {
        console.error("Stream error:", err);
        if (!res.headersSent) {
            res.status(500).json({ success: false, message: "Erreur lors de la création du fichier PDF" });
        }
    });

    doc.pipe(stream);

    // ── Header ──────────────────────────────────────────
    doc
        .fontSize(26)
        .font("Helvetica-Bold")
        .text("INSPECTFLOW", { align: "center" });

    doc
        .fontSize(11)
        .font("Helvetica")
        .fillColor("#888888")
        .text("Rapport de devis d'inspection", { align: "center" });

    doc.moveDown(0.5);

    // Divider line
    doc
        .moveTo(50, doc.y)
        .lineTo(550, doc.y)
        .strokeColor("#cccccc")
        .stroke();

    doc.moveDown(1);

    // ── Reference & Status ───────────────────────────────
    doc
        .fontSize(12)
        .font("Helvetica-Bold")
        .fillColor("#000000")
        .text("Référence : ", { continued: true })
        .font("Helvetica")
        .text(reference || "N/A");

    doc
        .font("Helvetica-Bold")
        .text("Statut : ", { continued: true })
        .font("Helvetica")
        .text(
            status === "validated" ? "Validé" :
            status === "pending"   ? "En attente" :
            status === "rejected"  ? "Refusé" : status || "N/A"
        );

    doc.moveDown(1);

    // ── Quote Details ────────────────────────────────────
    doc
        .fontSize(14)
        .font("Helvetica-Bold")
        .text("Détails du devis");

    doc
        .moveTo(50, doc.y + 4)
        .lineTo(550, doc.y + 4)
        .strokeColor("#eeeeee")
        .stroke();

    doc.moveDown(0.8);

    const fields = [
        ["Type d'inspection", title || type || "N/A"],
        ["Client",            clientName    || "N/A"],
        ["Contact",           clientContact || "N/A"],
        ["Adresse",           address       || "N/A"],
        ["Date programmée",   date          || "N/A"],
        ["Montant total",     price ? `${Number(price).toLocaleString("fr-FR")} €` : "N/A"],
    ];

    doc.fontSize(12);
    fields.forEach(([label, value]) => {
        doc
            .font("Helvetica-Bold")
            .text(`${label} : `, { continued: true })
            .font("Helvetica")
            .text(value);
    });

    doc.moveDown(2);

    // ── Footer ───────────────────────────────────────────
    doc
        .moveTo(50, doc.y)
        .lineTo(550, doc.y)
        .strokeColor("#cccccc")
        .stroke();

    doc.moveDown(0.5);

    doc
        .fontSize(10)
        .font("Helvetica")
        .fillColor("#888888")
        .text(
            `Document généré le ${new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })} — InspectFlow`,
            { align: "center" }
        );

    doc.end();

    stream.on("finish", async () => {
        try {
            // Save to database
            const { Report, QuoteRequest } = require("../models");
            
            // Find QuoteRequest to link it
            const quote = await QuoteRequest.findOne({ where: { reference } });
            
            await Report.create({
                nomFichier: fileName,
                urlPdf: `/uploads/${fileName}`,
                dateGeneration: new Date(),
                QuoteRequestId: quote ? quote.id : null
            });

            res.json({
                success: true,
                message: "PDF généré avec succès",
                fileName
            });
        } catch (dbErr) {
            console.error("Database save error:", dbErr);
            // Still return success since PDF was generated
            res.json({
                success: true,
                message: "PDF généré (erreur BDD)",
                fileName
            });
        }
    });

};