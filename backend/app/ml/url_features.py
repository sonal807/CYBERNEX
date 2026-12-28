import re
import ipaddress
from urllib.parse import urlparse


def extract_url_features(url: str) -> list:
    url = url.strip()

    if not re.match(r"^https?://", url, re.I):
        url = "http://" + url

    parsed = urlparse(url)

    # Treat a domain's root URL with or without a trailing slash as equivalent.
    # Example: https://example.com and https://example.com/
    if parsed.path == "/":
        parsed = parsed._replace(path="")
        url = parsed.geturl()

    hostname = parsed.hostname or ""
    path = parsed.path or ""
    query = parsed.query or ""

    try:
        ipaddress.ip_address(hostname)
        is_ip = 1
    except ValueError:
        is_ip = 0

    features = [
        len(url),
        len(hostname),
        len(path),
        len(query),
        url.count("."),
        url.count("-"),
        url.count("@"),
        url.count("?"),
        url.count("="),
        url.count("&"),
        url.count("%"),
        url.count("/"),
        url.count("//"),
        sum(char.isdigit() for char in url),
        sum(char.isalpha() for char in url),
        sum(not char.isalnum() for char in url),
        len(hostname.split(".")),
        int(parsed.scheme.lower() == "https"),
        is_ip,
        int("@" in url),
        int("login" in url.lower()),
        int("verify" in url.lower()),
        int("secure" in url.lower()),
        int("account" in url.lower()),
        int("update" in url.lower()),
        int("password" in url.lower()),
        int("confirm" in url.lower()),
        int("bank" in url.lower()),
        int("paypal" in url.lower()),
        int("free" in url.lower())
    ]

    return features


URL_FEATURE_NAMES = [
    "url_length", "hostname_length", "path_length", "query_length",
    "dot_count", "hyphen_count", "at_count", "question_count",
    "equal_count", "ampersand_count", "percent_count", "slash_count",
    "double_slash_count", "digit_count", "letter_count",
    "special_char_count", "subdomain_count", "https", "ip_address",
    "at_symbol", "has_login", "has_verify", "has_secure",
    "has_account", "has_update", "has_password", "has_confirm",
    "has_bank", "has_paypal", "has_free"
]
