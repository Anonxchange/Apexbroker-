export interface FuturesPricingRow {
  label: string;
  value: string;
}

export interface FuturesPlanCard {
  badge: string;
  salePrice: string;
  origPrice: string;
  rows: FuturesPricingRow[];
}

export interface FuturesComparisonRow {
  feature: string;
  pro: string;
  standard: string;
}

export interface FuturesTabData {
  key: "25k" | "50k" | "100k" | "150k";
  label: string;
  tabClass: string;
  popular: boolean;
  cards: [FuturesPlanCard, FuturesPlanCard];
  comparison: {
    headers: string[];
    rows: FuturesComparisonRow[];
  };
}

export const FUTURES_PRICING_TABS: FuturesTabData[] = [
  {
    "key": "25k",
    "label": "$25,000",
    "tabClass": "_4",
    "popular": true,
    "cards": [
      {
        "badge": "Ascent",
        "salePrice": "$55.6",
        "origPrice": "$139",
        "rows": [
          {
            "label": "Account Size",
            "value": "$25,000"
          },
          {
            "label": "Drawdown Type",
            "value": "EOD"
          },
          {
            "label": "Time to Complete",
            "value": "30 Days"
          },
          {
            "label": "Drawdown",
            "value": "$1000.00"
          },
          {
            "label": "Profit Target",
            "value": "$1500.00"
          },
          {
            "label": "Min Days to Pass",
            "value": "2"
          },
          {
            "label": "Maximum Contracts",
            "value": "1Mini 10 Micros"
          },
          {
            "label": "Reset",
            "value": "$47.04"
          },
          {
            "label": "Activation Fee",
            "value": "No"
          },
          {
            "label": "Profit Split",
            "value": "90%"
          },
          {
            "label": "Consistency",
            "value": "Only on Funded"
          }
        ]
      },
      {
        "badge": "Accelerated",
        "salePrice": "$44.16",
        "origPrice": "$110.40",
        "rows": [
          {
            "label": "Account Size",
            "value": "$25,000"
          },
          {
            "label": "Drawdown Type",
            "value": "Trailing"
          },
          {
            "label": "Time to Complete",
            "value": "30 Days"
          },
          {
            "label": "Drawdown",
            "value": "$1000.00"
          },
          {
            "label": "Profit Target",
            "value": "$1500.00"
          },
          {
            "label": "Min Days to Pass",
            "value": "1"
          },
          {
            "label": "Maximum Contracts",
            "value": "1 Mini 10 Microd"
          },
          {
            "label": "Reset",
            "value": "$41.40"
          },
          {
            "label": "Activation Fee",
            "value": "No"
          },
          {
            "label": "Profit Split",
            "value": "90%"
          },
          {
            "label": "Consistency",
            "value": "Only on Funded"
          }
        ]
      }
    ],
    "comparison": {
      "headers": [
        "Feature",
        "Pro ($50000)",
        "Standard ($50000)"
      ],
      "rows": [
        {
          "feature": "Profit Targets",
          "pro": "$4,000",
          "standard": "$3,000"
        },
        {
          "feature": "Drawdown Limits",
          "pro": "$2,000",
          "standard": "$2,000"
        },
        {
          "feature": "Max Contracts",
          "pro": "4",
          "standard": "5"
        },
        {
          "feature": "Consistency Rule",
          "pro": "30% max daily profit",
          "standard": "40% max daily profit"
        },
        {
          "feature": "Daily Profit Cap",
          "pro": "4% of account size",
          "standard": "4% of account size"
        },
        {
          "feature": "Payout Requirements",
          "pro": "5 winning days of at least $150",
          "standard": "5 winning days of at least $150"
        },
        {
          "feature": "Min Payout",
          "pro": "$500",
          "standard": "$500"
        },
        {
          "feature": "Max Payout per Cycle",
          "pro": "$4,000",
          "standard": "$4,000"
        },
        {
          "feature": "Required Buffer",
          "pro": "$2,000",
          "standard": "$2,000"
        },
        {
          "feature": "Activation Fee",
          "pro": "$110",
          "standard": "None"
        },
        {
          "feature": "Max Funded Accounts",
          "pro": "5 accounts",
          "standard": "10 accounts"
        },
        {
          "feature": "Live account eligibility",
          "pro": "After 7 payout cycles or $28,000 in withdrawals",
          "standard": "After 7 payout cycles or $28,000 in withdrawals"
        },
        {
          "feature": "Price",
          "pro": "$189/month",
          "standard": "$89/month"
        }
      ]
    }
  },
  {
    "key": "50k",
    "label": "$50,000",
    "tabClass": "_1",
    "popular": true,
    "cards": [
      {
        "badge": "Ascent",
        "salePrice": "$98",
        "origPrice": "$245",
        "rows": [
          {
            "label": "Account Size",
            "value": "$50,000"
          },
          {
            "label": "Drawdown Type",
            "value": "EOD"
          },
          {
            "label": "Time to Complete",
            "value": "30 Days"
          },
          {
            "label": "Drawdown",
            "value": "$2000.00"
          },
          {
            "label": "Profit Target",
            "value": "$3000.00"
          },
          {
            "label": "Min Days to Pass",
            "value": "2"
          },
          {
            "label": "Maximum Contracts",
            "value": "2Mini and 20Micro"
          },
          {
            "label": "Reset",
            "value": "$125.00"
          },
          {
            "label": "Activation Fee",
            "value": "No"
          },
          {
            "label": "Profit Split",
            "value": "90%"
          },
          {
            "label": "Consistency",
            "value": "Only on Funded"
          }
        ]
      },
      {
        "badge": "Accelerated",
        "salePrice": "$73.61",
        "origPrice": "$184",
        "rows": [
          {
            "label": "Account Size",
            "value": "$50,000"
          },
          {
            "label": "Drawdown Type",
            "value": "Trailing"
          },
          {
            "label": "Time to Complete",
            "value": "30 Days"
          },
          {
            "label": "Drawdown",
            "value": "$2000.00"
          },
          {
            "label": "Profit Target",
            "value": "$3000.00"
          },
          {
            "label": "Min Days to Pass",
            "value": "1"
          },
          {
            "label": "Maximum Contracts",
            "value": "2Mini and 20Micro"
          },
          {
            "label": "Reset",
            "value": "$79"
          },
          {
            "label": "Activation Fee",
            "value": "No"
          },
          {
            "label": "Profit Split",
            "value": "90%"
          },
          {
            "label": "Consistency",
            "value": "Only on Funded"
          }
        ]
      }
    ],
    "comparison": {
      "headers": [
        "Feature",
        "Pro ($50000)",
        "Standard ($50000)"
      ],
      "rows": [
        {
          "feature": "Profit Targets",
          "pro": "$4,000",
          "standard": "$3,000"
        },
        {
          "feature": "Drawdown Limits",
          "pro": "$2,000",
          "standard": "$2,000"
        },
        {
          "feature": "Max Contracts",
          "pro": "4",
          "standard": "5"
        },
        {
          "feature": "Consistency Rule",
          "pro": "30% max daily profit",
          "standard": "40% max daily profit"
        },
        {
          "feature": "Daily Profit Cap",
          "pro": "4% of account size",
          "standard": "4% of account size"
        },
        {
          "feature": "Payout Requirements",
          "pro": "5 winning days of at least $150",
          "standard": "5 winning days of at least $150"
        },
        {
          "feature": "Min Payout",
          "pro": "$500",
          "standard": "$500"
        },
        {
          "feature": "Max Payout per Cycle",
          "pro": "$4,000",
          "standard": "$4,000"
        },
        {
          "feature": "Required Buffer",
          "pro": "$2,000",
          "standard": "$2,000"
        },
        {
          "feature": "Activation Fee",
          "pro": "$110",
          "standard": "None"
        },
        {
          "feature": "Max Funded Accounts",
          "pro": "5 accounts",
          "standard": "10 accounts"
        },
        {
          "feature": "Live account eligibility",
          "pro": "After 7 payout cycles or $28,000 in withdrawals",
          "standard": "After 7 payout cycles or $28,000 in withdrawals"
        },
        {
          "feature": "Price",
          "pro": "$189/month",
          "standard": "$89/month"
        }
      ]
    }
  },
  {
    "key": "100k",
    "label": "$100,000",
    "tabClass": "_2",
    "popular": true,
    "cards": [
      {
        "badge": "Ascent",
        "salePrice": "$147.21",
        "origPrice": "$368",
        "rows": [
          {
            "label": "Account Size",
            "value": "$100,000"
          },
          {
            "label": "Drawdown Type",
            "value": "EOD"
          },
          {
            "label": "Time to Complete",
            "value": "30 Days"
          },
          {
            "label": "Drawdown",
            "value": "$3000.00"
          },
          {
            "label": "Profit Target",
            "value": "$6000.00"
          },
          {
            "label": "Min Days to Pass",
            "value": "2"
          },
          {
            "label": "Maximum Contracts",
            "value": "6Mini and 60Micro"
          },
          {
            "label": "Reset",
            "value": "$188.70"
          },
          {
            "label": "Activation Fee",
            "value": "No"
          },
          {
            "label": "Profit Split",
            "value": "90%"
          },
          {
            "label": "Consistency",
            "value": ""
          }
        ]
      },
      {
        "badge": "Accelerated",
        "salePrice": "$110.40",
        "origPrice": "$276",
        "rows": [
          {
            "label": "Account Size",
            "value": "$100,000"
          },
          {
            "label": "Drawdown Type",
            "value": "Trailing"
          },
          {
            "label": "Time to Complete",
            "value": "30 Days"
          },
          {
            "label": "Drawdown",
            "value": "$3000.00"
          },
          {
            "label": "Profit Target",
            "value": "$6000.00"
          },
          {
            "label": "Min Days to Pass",
            "value": "1"
          },
          {
            "label": "Maximum Contracts",
            "value": "6Mini and 60Micro"
          },
          {
            "label": "Reset",
            "value": "$118.00"
          },
          {
            "label": "Activation Fee",
            "value": "No"
          },
          {
            "label": "Profit Split",
            "value": "90%"
          },
          {
            "label": "Consistency",
            "value": "Only on Funded"
          }
        ]
      }
    ],
    "comparison": {
      "headers": [
        "Feature",
        "Pro ($50000)",
        "Standard ($50000)"
      ],
      "rows": [
        {
          "feature": "Profit Targets",
          "pro": "$4,000",
          "standard": "$3,000"
        },
        {
          "feature": "Drawdown Limits",
          "pro": "$2,000",
          "standard": "$2,000"
        },
        {
          "feature": "Max Contracts",
          "pro": "4",
          "standard": "5"
        },
        {
          "feature": "Consistency Rule",
          "pro": "30% max daily profit",
          "standard": "40% max daily profit"
        },
        {
          "feature": "Daily Profit Cap",
          "pro": "4% of account size",
          "standard": "4% of account size"
        },
        {
          "feature": "Payout Requirements",
          "pro": "5 winning days of at least $150",
          "standard": "5 winning days of at least $150"
        },
        {
          "feature": "Min Payout",
          "pro": "$500",
          "standard": "$500"
        },
        {
          "feature": "Max Payout per Cycle",
          "pro": "$4,000",
          "standard": "$4,000"
        },
        {
          "feature": "Required Buffer",
          "pro": "$2,000",
          "standard": "$2,000"
        },
        {
          "feature": "Activation Fee",
          "pro": "$110",
          "standard": "None"
        },
        {
          "feature": "Max Funded Accounts",
          "pro": "5 accounts",
          "standard": "10 accounts"
        },
        {
          "feature": "Live account eligibility",
          "pro": "After 7 payout cycles or $28,000 in withdrawals",
          "standard": "After 7 payout cycles or $28,000 in withdrawals"
        },
        {
          "feature": "Price",
          "pro": "$189/month",
          "standard": "$89/month"
        }
      ]
    }
  },
  {
    "key": "150k",
    "label": "$150,000",
    "tabClass": "_3",
    "popular": true,
    "cards": [
      {
        "badge": "Ascent",
        "salePrice": "$242.80",
        "origPrice": "$607",
        "rows": [
          {
            "label": "Account Size",
            "value": "$150,000"
          },
          {
            "label": "Drawdown Type",
            "value": "EOD"
          },
          {
            "label": "Time to Complete",
            "value": "30 Days"
          },
          {
            "label": "Drawdown",
            "value": "$4500.00"
          },
          {
            "label": "Profit Target",
            "value": "$10000.00"
          },
          {
            "label": "Min Days to Pass",
            "value": "2"
          },
          {
            "label": "Maximum Contracts",
            "value": "9Mini and 90Micro"
          },
          {
            "label": "Reset",
            "value": "$310.00"
          },
          {
            "label": "Activation Fee",
            "value": "No"
          },
          {
            "label": "Profit Split",
            "value": "90%"
          },
          {
            "label": "Consistency",
            "value": "Only on Funded"
          }
        ]
      },
      {
        "badge": "Accelerated",
        "salePrice": "$181.60",
        "origPrice": "$454",
        "rows": [
          {
            "label": "Account Size",
            "value": "$150,000"
          },
          {
            "label": "Drawdown Type",
            "value": "Trailing"
          },
          {
            "label": "Time to Complete",
            "value": "30 Days"
          },
          {
            "label": "Drawdown",
            "value": "$4500.00"
          },
          {
            "label": "Profit Target",
            "value": "$10000.00"
          },
          {
            "label": "Min Days to Pass",
            "value": "1"
          },
          {
            "label": "Maximum Contracts",
            "value": "9Mini and 90Micro"
          },
          {
            "label": "Reset",
            "value": "$194.00"
          },
          {
            "label": "Activation Fee",
            "value": "No"
          },
          {
            "label": "Profit Split",
            "value": "90%"
          },
          {
            "label": "Consistency",
            "value": "Only on Funded"
          }
        ]
      }
    ],
    "comparison": {
      "headers": [
        "Feature",
        "Pro ($50000)",
        "Standard ($50000)"
      ],
      "rows": [
        {
          "feature": "Profit Targets",
          "pro": "$4,000",
          "standard": "$3,000"
        },
        {
          "feature": "Drawdown Limits",
          "pro": "$2,000",
          "standard": "$2,000"
        },
        {
          "feature": "Max Contracts",
          "pro": "4",
          "standard": "5"
        },
        {
          "feature": "Consistency Rule",
          "pro": "30% max daily profit",
          "standard": "40% max daily profit"
        },
        {
          "feature": "Daily Profit Cap",
          "pro": "4% of account size",
          "standard": "4% of account size"
        },
        {
          "feature": "Payout Requirements",
          "pro": "5 winning days of at least $150",
          "standard": "5 winning days of at least $150"
        },
        {
          "feature": "Min Payout",
          "pro": "$500",
          "standard": "$500"
        },
        {
          "feature": "Max Payout per Cycle",
          "pro": "$4,000",
          "standard": "$4,000"
        },
        {
          "feature": "Required Buffer",
          "pro": "$2,000",
          "standard": "$2,000"
        },
        {
          "feature": "Activation Fee",
          "pro": "$110",
          "standard": "None"
        },
        {
          "feature": "Max Funded Accounts",
          "pro": "5 accounts",
          "standard": "10 accounts"
        },
        {
          "feature": "Live account eligibility",
          "pro": "After 7 payout cycles or $28,000 in withdrawals",
          "standard": "After 7 payout cycles or $28,000 in withdrawals"
        },
        {
          "feature": "Price",
          "pro": "$189/month",
          "standard": "$89/month"
        }
      ]
    }
  }
];
