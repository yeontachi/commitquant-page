window.CQ_APPENDIX_RESULTS = {
  "source": {
    "table": 6,
    "paper_page": 14,
    "section": "Appendix B: Additional Experimental Results",
    "metrics": [
      "MMMU",
      "MME",
      "AI2D",
      "MMStar",
      "POPE",
      "TextVQA",
      "SEED-I",
      "Avg."
    ],
    "extraction": "Numeric cells extracted by their PDF word coordinates; all rows and model configurations retained."
  },
  "models": [
    {
      "label": "LLaDA-V-8B",
      "rows": [
        {
          "name": "Full precision",
          "values": [
            49.0,
            1994.99,
            77.78,
            60.37,
            86.86,
            64.36,
            74.78,
            100.0
          ],
          "precision": "FP16"
        },
        {
          "name": "QuaRot",
          "values": [
            47.44,
            1975.48,
            77.3,
            57.25,
            86.6,
            60.27,
            74.17,
            97.51
          ],
          "venue": "NeurIPS 2024"
        },
        {
          "name": "SpinQuant",
          "values": [
            45.67,
            1870.63,
            75.84,
            57.34,
            86.49,
            59.38,
            74.21,
            95.79
          ],
          "venue": "ICLR 2025"
        },
        {
          "name": "FlatQuant",
          "values": [
            46.78,
            1965.83,
            77.1,
            58.87,
            86.7,
            63.38,
            74.43,
            98.35
          ],
          "venue": "ICML 2025"
        },
        {
          "name": "MBQ",
          "values": [
            22.78,
            110.28,
            8.19,
            4.05,
            65.13,
            0.0,
            4.31,
            21.43
          ],
          "venue": "CVPR 2025"
        },
        {
          "name": "ImpQuant",
          "values": [
            35.0,
            1403.92,
            57.48,
            43.87,
            75.49,
            0.85,
            67.65,
            66.72
          ],
          "venue": "ICML 2026"
        },
        {
          "name": "DLLMQuant++",
          "values": [
            33.11,
            803.72,
            49.71,
            37.18,
            14.84,
            6.18,
            46.2,
            45.97
          ],
          "venue": "ICML 2026",
          "reimplementation": true
        },
        {
          "name": "FAIR-Calib",
          "values": [
            47.56,
            1962.98,
            76.13,
            58.49,
            87.17,
            61.95,
            74.57,
            98.08
          ],
          "venue": "ICML 2026",
          "reimplementation": true
        },
        {
          "name": "CommitQuant",
          "values": [
            48.11,
            1958.55,
            77.33,
            59.41,
            86.98,
            63.07,
            74.63,
            98.87
          ]
        }
      ]
    },
    {
      "label": "LaViDa-LLaDA-8B (Full-DLM)",
      "rows": [
        {
          "name": "Full precision",
          "values": [
            44.33,
            1722.44,
            69.27,
            45.72,
            83.41,
            58.84,
            66.42,
            100.0
          ],
          "precision": "BF16"
        },
        {
          "name": "QuaRot",
          "values": [
            42.22,
            1682.27,
            68.56,
            46.16,
            82.94,
            57.78,
            66.04,
            98.56
          ],
          "venue": "NeurIPS 2024"
        },
        {
          "name": "SpinQuant",
          "values": [
            42.11,
            1642.67,
            68.36,
            46.2,
            82.65,
            57.92,
            65.39,
            98.01
          ],
          "venue": "ICLR 2025"
        },
        {
          "name": "FlatQuant",
          "values": [
            43.11,
            1624.46,
            69.13,
            46.11,
            83.13,
            58.38,
            66.3,
            98.7
          ],
          "venue": "ICML 2025"
        },
        {
          "name": "MBQ",
          "values": [
            25.33,
            370.68,
            8.45,
            3.16,
            41.01,
            5.38,
            11.04,
            24.67
          ],
          "venue": "CVPR 2025"
        },
        {
          "name": "ImpQuant",
          "values": [
            34.22,
            1348.35,
            53.82,
            37.49,
            81.55,
            43.86,
            59.21,
            82.38
          ],
          "venue": "ICML 2026"
        },
        {
          "name": "DLLMQuant++",
          "values": [
            36.0,
            1520.42,
            64.57,
            42.93,
            84.34,
            44.98,
            59.01,
            89.0
          ],
          "venue": "ICML 2026",
          "reimplementation": true
        },
        {
          "name": "FAIR-Calib",
          "values": [
            44.0,
            1628.99,
            69.27,
            46.27,
            83.86,
            57.85,
            66.66,
            99.18
          ],
          "venue": "ICML 2026",
          "reimplementation": true
        },
        {
          "name": "CommitQuant",
          "values": [
            44.22,
            1686.55,
            69.27,
            46.34,
            83.53,
            58.27,
            66.98,
            99.86
          ]
        }
      ]
    },
    {
      "label": "LaViDa-LLaDA-8B (Prefix-DLM)",
      "rows": [
        {
          "name": "Full precision",
          "values": [
            44.22,
            1694.4,
            70.08,
            46.87,
            83.75,
            56.33,
            66.61,
            100.0
          ],
          "precision": "BF16"
        },
        {
          "name": "QuaRot",
          "values": [
            41.89,
            1691.96,
            67.94,
            45.46,
            83.36,
            54.8,
            66.89,
            97.97
          ],
          "venue": "NeurIPS 2024"
        },
        {
          "name": "SpinQuant",
          "values": [
            41.0,
            1688.22,
            67.26,
            43.75,
            83.62,
            54.5,
            65.42,
            96.64
          ],
          "venue": "ICLR 2025"
        },
        {
          "name": "FlatQuant",
          "values": [
            42.78,
            1641.03,
            68.78,
            45.52,
            84.13,
            55.42,
            66.54,
            98.23
          ],
          "venue": "ICML 2025"
        },
        {
          "name": "MBQ",
          "values": [
            24.89,
            378.2,
            3.79,
            1.66,
            46.84,
            1.98,
            4.73,
            22.01
          ],
          "venue": "CVPR 2025"
        },
        {
          "name": "ImpQuant",
          "values": [
            33.33,
            1429.88,
            51.49,
            39.89,
            80.55,
            38.59,
            59.28,
            81.72
          ],
          "venue": "ICML 2026"
        },
        {
          "name": "DLLMQuant++",
          "values": [
            37.22,
            1531.88,
            63.41,
            41.89,
            84.02,
            42.92,
            59.35,
            88.58
          ],
          "venue": "ICML 2026",
          "reimplementation": true
        },
        {
          "name": "FAIR-Calib",
          "values": [
            44.0,
            1633.65,
            68.62,
            44.39,
            83.21,
            56.11,
            66.71,
            98.24
          ],
          "venue": "ICML 2026",
          "reimplementation": true
        },
        {
          "name": "CommitQuant",
          "values": [
            43.22,
            1702.46,
            69.14,
            45.41,
            84.0,
            55.61,
            66.92,
            99.03
          ]
        }
      ]
    },
    {
      "label": "LaViDa-Dream-7B (Full-DLM)",
      "rows": [
        {
          "name": "Full precision",
          "values": [
            42.33,
            1839.15,
            68.43,
            46.21,
            85.91,
            57.45,
            69.75,
            100.0
          ],
          "precision": "BF16"
        },
        {
          "name": "QuaRot",
          "values": [
            40.33,
            1805.76,
            67.68,
            45.96,
            85.12,
            56.38,
            68.79,
            98.24
          ],
          "venue": "NeurIPS 2024"
        },
        {
          "name": "SpinQuant",
          "values": [
            40.78,
            1778.91,
            68.01,
            44.52,
            85.13,
            54.99,
            68.76,
            97.45
          ],
          "venue": "ICLR 2025"
        },
        {
          "name": "FlatQuant",
          "values": [
            40.67,
            1768.59,
            68.48,
            45.91,
            86.2,
            56.32,
            69.26,
            98.48
          ],
          "venue": "ICML 2025"
        },
        {
          "name": "MBQ",
          "values": [
            26.11,
            733.0,
            4.95,
            6.41,
            51.32,
            5.28,
            7.75,
            28.95
          ],
          "venue": "CVPR 2025"
        },
        {
          "name": "ImpQuant",
          "values": [
            31.44,
            1504.83,
            55.31,
            38.66,
            79.57,
            34.64,
            61.49,
            80.24
          ],
          "venue": "ICML 2026"
        },
        {
          "name": "DLLMQuant++",
          "values": [
            33.67,
            1506.68,
            62.18,
            42.16,
            84.57,
            35.98,
            62.85,
            84.96
          ],
          "venue": "ICML 2026",
          "reimplementation": true
        },
        {
          "name": "FAIR-Calib",
          "values": [
            41.22,
            1763.29,
            67.88,
            45.37,
            86.15,
            54.54,
            69.75,
            97.98
          ],
          "venue": "ICML 2026",
          "reimplementation": true
        },
        {
          "name": "CommitQuant",
          "values": [
            41.56,
            1838.74,
            67.81,
            45.19,
            85.77,
            56.71,
            69.39,
            99.01
          ]
        }
      ]
    },
    {
      "label": "LaViDa-Dream-7B (Prefix-DLM)",
      "rows": [
        {
          "name": "Full precision",
          "values": [
            42.33,
            1856.16,
            68.85,
            45.3,
            85.84,
            57.03,
            69.73,
            100.0
          ],
          "precision": "BF16"
        },
        {
          "name": "QuaRot",
          "values": [
            39.78,
            1756.27,
            67.0,
            43.55,
            85.44,
            56.31,
            68.85,
            97.01
          ],
          "venue": "NeurIPS 2024"
        },
        {
          "name": "SpinQuant",
          "values": [
            40.56,
            1747.62,
            66.68,
            43.45,
            84.96,
            54.39,
            68.62,
            96.5
          ],
          "venue": "ICLR 2025"
        },
        {
          "name": "FlatQuant",
          "values": [
            42.11,
            1754.16,
            68.43,
            44.6,
            86.2,
            56.17,
            69.37,
            98.6
          ],
          "venue": "ICML 2025"
        },
        {
          "name": "MBQ",
          "values": [
            26.56,
            324.15,
            1.17,
            1.05,
            57.54,
            3.13,
            2.09,
            22.82
          ],
          "venue": "CVPR 2025"
        },
        {
          "name": "ImpQuant",
          "values": [
            28.78,
            1511.64,
            53.3,
            29.41,
            78.85,
            32.32,
            57.44,
            74.67
          ],
          "venue": "ICML 2026"
        },
        {
          "name": "DLLMQuant++",
          "values": [
            35.22,
            1465.48,
            62.08,
            40.54,
            84.32,
            34.77,
            63.31,
            84.54
          ],
          "venue": "ICML 2026",
          "reimplementation": true
        },
        {
          "name": "FAIR-Calib",
          "values": [
            41.33,
            1798.95,
            68.07,
            44.48,
            86.0,
            56.23,
            69.37,
            98.55
          ],
          "venue": "ICML 2026",
          "reimplementation": true
        },
        {
          "name": "CommitQuant",
          "values": [
            42.22,
            1817.04,
            68.2,
            44.81,
            85.73,
            56.46,
            69.44,
            99.15
          ]
        }
      ]
    }
  ]
};
