"""Focused regression tests for the runtime document-domain rules."""

from app.main import _classify_document_domain


def test_pan_like_requires_multiple_template_signals():
    text = "SYNTHETIC DOCUMENT PAN-LIKE TEST CARD NOT AN OFFICIAL IDENTITY DOCUMENT PAN Name Father's Name Date of Birth"
    assert _classify_document_domain(text) == "pan_like"
    assert _classify_document_domain("PAN name only") == "general"


def test_identity_card_takes_precedence_over_pan_like_signals():
    text = "STUDENT ID Name Date of Birth PAN Father's Name"
    assert _classify_document_domain(text) == "identity-card"


def test_existing_domains_are_preserved():
    assert _classify_document_domain("invoice GST subtotal tax") == "invoice"
    assert _classify_document_domain("marksheet marks semester grade") == "marksheet"
    assert _classify_document_domain("degree certificate certify") == "certificate"
    assert _classify_document_domain("unrelated document") == "general"


def test_pan_like_is_outside_validated_ml_domains():
    from app.forensics.modules import ML_VALIDATED_DOMAINS

    assert "pan_like" not in ML_VALIDATED_DOMAINS
