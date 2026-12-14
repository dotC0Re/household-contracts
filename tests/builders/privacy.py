"""A household for the privacy checks and the check for leaked values."""

from __future__ import annotations

from typing import Any

from .household import (
    contract,
    fee,
    months,
    period,
    record,
    subentry,
    uid,
    unit,
)

# Values that must never leave the household (SEC-03).
SECRETS = (
    "Zebra power",
    "Okapi water",
    "Quokka Energy",
    "Narwhal Tariff",
    "SECRET-REF-77",
    "NOTICE-REF-88",
    "0.4321",
    "17.89",
    "2026-03-17",
    "2027-03-16",
    "2027-05-11",
    "2027-07-01",
    "2027-12-24",
    # Bonuses (SEC-06): label, amounts, dates and reference.
    "Platypus bonus",
    "Axolotl bonus",
    "73.21",
    "41.07",
    "2027-08-19",
    "2027-02-03",
    "BONUS-REF-99",
)


def household() -> list[tuple[Any, dict[str, Any]]]:
    """Two services with every kind of contract data."""
    power = record(
        contract(
            1,
            "electricity_1",
            "2026-03-17",
            period(1, "2026-03-17", unit("0.4321"), fee("17.89")),
            renewal="fixed",
            minimum_term=12,
            renewal_months=12,
            notice_period=months(1),
            supplier="Quokka Energy",
            tariff="Narwhal Tariff",
            source_ref="SECRET-REF-77",
            guarantee_type="full",
            guarantee_until="2027-12-24",
            notices=[
                {
                    "notice_id": uid(1, 3),
                    "received": "2027-05-11",
                    "effective": "2027-07-01",
                    "kind": "increase",
                    "source_ref": "NOTICE-REF-88",
                }
            ],
            bonuses=[
                {
                    "bonus_id": uid(1, 4),
                    "label": "Platypus bonus",
                    "amount": "73.21",
                    "expected": "2027-08-19",
                    "source_ref": "BONUS-REF-99",
                },
                {
                    "bonus_id": uid(2, 4),
                    "label": "Axolotl bonus",
                    "amount": "41.07",
                    "expected": "2027-03-16",
                    "received": "2027-02-03",
                },
            ],
        ),
        taxes=(("2026-03-17", "19"),),
    )
    water = record(
        contract(2, "water_1", "2026-03-17", period(2, "2026-03-17", unit("0.4321"))),
        taxes=(("2026-03-17", "7"),),
    )
    return [
        (subentry(1, "Zebra power"), power),
        (subentry(2, "Okapi water", "water"), water),
    ]


def leaked(text: str) -> list[str]:
    """The secrets found in a text."""
    return [secret for secret in SECRETS if secret in text]
