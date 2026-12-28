from io import BytesIO
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

from app.services.report_service import get_report_data
from app.services.analytics_service import get_model_metrics


def safe_text(value):
    return escape(str(value if value is not None else "N/A"))


def format_metric(value):
    if value is None:
        return "N/A"

    try:
        numeric_value = float(value)

        # Support metrics stored either as fractions (0.0-1.0)
        # or as percentages (0.0-100.0).
        if 0 <= numeric_value <= 1:
            numeric_value *= 100

        return f"{numeric_value:.2f}%"

    except (TypeError, ValueError):
        return safe_text(value)


def generate_pdf_report(db, user_id: int):
    report_data = get_report_data(db=db, user_id=user_id)
    model_metrics = get_model_metrics(db)

    buffer = BytesIO()

    document = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=15 * mm,
        leftMargin=15 * mm,
        topMargin=18 * mm,
        bottomMargin=18 * mm,
        title="CYBERNEX Security Report",
        author="CYBERNEX",
    )

    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        "CyberTitle",
        parent=styles["Title"],
        fontSize=23,
        textColor=colors.HexColor("#2563EB"),
        alignment=TA_CENTER,
        spaceAfter=8,
    )

    subtitle_style = ParagraphStyle(
        "CyberSubtitle",
        parent=styles["BodyText"],
        alignment=TA_CENTER,
        textColor=colors.HexColor("#64748B"),
    )

    heading_style = ParagraphStyle(
        "CyberHeading",
        parent=styles["Heading2"],
        textColor=colors.HexColor("#1D4ED8"),
        spaceBefore=12,
        spaceAfter=8,
    )

    elements = []

    summary = report_data.get("summary", {})
    recent_scans = report_data.get("recent_scans", [])

    # Report title
    elements.append(Paragraph("CYBERNEX", title_style))
    elements.append(
        Paragraph(
            "AI-Powered Cyber Threat Detection Report",
            subtitle_style,
        )
    )
    elements.append(Spacer(1, 15))

    # Security overview
    elements.append(
        Paragraph("Security Overview", heading_style)
    )

    summary_data = [
        ["Metric", "Value"],
        ["Total Scans", str(summary.get("total_scans", 0))],
        ["Phishing Detected", str(summary.get("phishing_detected", 0))],
        ["Suspicious Detected", str(summary.get("suspicious_scans", 0))],
        ["Legitimate Scans", str(summary.get("legitimate_scans", 0))],
        ["URL Scans", str(summary.get("url_scans", 0))],
        ["Email Scans", str(summary.get("email_scans", 0))],
        ["High Risk Scans", str(summary.get("high_risk_scans", 0))],
    ]

    summary_table = Table(
        summary_data,
        colWidths=[85 * mm, 75 * mm],
    )

    summary_table.setStyle(
        TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#12243A")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#CBD5E1")),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [
                colors.white,
                colors.HexColor("#F1F5F9"),
            ]),
            ("PADDING", (0, 0), (-1, -1), 8),
        ])
    )

    elements.append(summary_table)
    elements.append(Spacer(1, 12))

    # Recent scan activity
    elements.append(
        Paragraph("Recent Scan Activity", heading_style)
    )

    scan_data = [
        ["ID", "Type", "Prediction", "Risk", "Confidence", "Date"]
    ]

    for scan in recent_scans:
        scan_data.append([
            str(scan.id),
            safe_text(scan.scan_type),
            safe_text(scan.prediction),
            safe_text(scan.risk_level),
            f"{float(scan.confidence):.2f}%",
            safe_text(scan.created_at),
        ])

    if not recent_scans:
        scan_data.append([
            "-", "-", "No scans found", "-", "-", "-"
        ])

    scan_table = Table(
        scan_data,
        colWidths=[12 * mm, 20 * mm, 30 * mm, 20 * mm, 25 * mm, 48 * mm],
        repeatRows=1,
    )

    scan_table.setStyle(
        TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#12243A")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, -1), 7),
            ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#CBD5E1")),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [
                colors.white,
                colors.HexColor("#F1F5F9"),
            ]),
            ("PADDING", (0, 0), (-1, -1), 5),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ])
    )

    elements.append(scan_table)

    # Model metrics
    elements.append(
        Paragraph("Model Performance Metrics", heading_style)
    )

    metric_data = [
        ["Model", "Type", "Accuracy", "Precision", "Recall", "F1 Score"]
    ]

    for metric in model_metrics:
        metric_data.append([
            safe_text(metric.model_name),
            safe_text(metric.model_type),
            format_metric(metric.accuracy),
            format_metric(metric.precision),
            format_metric(metric.recall),
            format_metric(metric.f1_score),
        ])

    if not model_metrics:
        metric_data.append([
            "No model metrics available", "-", "-", "-", "-", "-"
        ])

    metric_table = Table(
        metric_data,
        colWidths=[35 * mm, 22 * mm, 24 * mm, 24 * mm, 24 * mm, 24 * mm],
        repeatRows=1,
    )

    metric_table.setStyle(
        TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#12243A")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, -1), 7),
            ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#CBD5E1")),
            ("PADDING", (0, 0), (-1, -1), 5),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ])
    )

    elements.append(metric_table)

    # Dataset and evaluation information
    elements.append(
        Paragraph("Model Evaluation Details", heading_style)
    )

    evaluation_data = [
        ["Model", "Dataset", "Evaluated At"],
    ]

    for metric in model_metrics:
        evaluation_data.append([
            safe_text(metric.model_name),
            safe_text(metric.dataset_name),
            safe_text(metric.evaluated_at),
        ])

    if not model_metrics:
        evaluation_data.append([
            "N/A", "N/A", "N/A"
        ])

    evaluation_table = Table(
        evaluation_data,
        colWidths=[45 * mm, 65 * mm, 67 * mm],
        repeatRows=1,
    )

    evaluation_table.setStyle(
        TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#12243A")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, -1), 7),
            ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#CBD5E1")),
            ("PADDING", (0, 0), (-1, -1), 5),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ])
    )

    elements.append(evaluation_table)
    elements.append(Spacer(1, 12))

    # Disclaimer
    elements.append(
        Paragraph("Disclaimer", heading_style)
    )

    elements.append(
        Paragraph(
            "This report is generated by CYBERNEX using trained machine "
            "learning models. Predictions are automated assessments and "
            "should not be treated as a guarantee of security. Always verify "
            "suspicious URLs and emails before interacting with them.",
            styles["BodyText"],
        )
    )

    # Footer
    def add_footer(canvas, doc):
        canvas.saveState()
        canvas.setFont("Helvetica", 8)
        canvas.setFillColor(colors.grey)

        canvas.drawString(
            15 * mm,
            10 * mm,
            "CYBERNEX | Confidential Security Report",
        )

        canvas.drawRightString(
            A4[0] - 15 * mm,
            10 * mm,
            f"Page {doc.page}",
        )

        canvas.restoreState()

    document.build(
        elements,
        onFirstPage=add_footer,
        onLaterPages=add_footer,
    )

    buffer.seek(0)
    return buffer
