window.BENCHMARK_DATA = {
  "lastUpdate": 1769734351723,
  "repoUrl": "https://github.com/0STG0T/jagua-rs-santa2025",
  "entries": {
    "Performance Tracker": [
      {
        "commit": {
          "author": {
            "email": "ostgot116@gmail.com",
            "name": "Asgat Akmaev",
            "username": "0STG0T"
          },
          "committer": {
            "email": "ostgot116@gmail.com",
            "name": "Asgat Akmaev",
            "username": "0STG0T"
          },
          "distinct": true,
          "id": "b0fb79397a3e86b23294d7644f2edb70e7d4106f",
          "message": "Square optimization support for Santa 2025\n\n- Modified Strip to have variable height\n- Added methods for changing both dimensions\n- Fixed warm start to load strip height\n- Added strip_max_dimension() method",
          "timestamp": "2026-01-30T02:28:16+03:00",
          "tree_id": "ec6ed1cb6f0231fe39aee3d0fda33cce43ce143e",
          "url": "https://github.com/0STG0T/jagua-rs-santa2025/commit/b0fb79397a3e86b23294d7644f2edb70e7d4106f"
        },
        "date": 1769729743994,
        "tool": "cargo",
        "benches": [
          {
            "name": "cde_collect_1k/3",
            "value": 2324583,
            "range": "± 185659",
            "unit": "ns/iter"
          },
          {
            "name": "cde_collect_1k/4",
            "value": 2657217,
            "range": "± 196228",
            "unit": "ns/iter"
          },
          {
            "name": "cde_collect_1k/5",
            "value": 2636327,
            "range": "± 146756",
            "unit": "ns/iter"
          },
          {
            "name": "cde_update_1k/3",
            "value": 2392428,
            "range": "± 90470",
            "unit": "ns/iter"
          },
          {
            "name": "cde_update_1k/4",
            "value": 4173581,
            "range": "± 86177",
            "unit": "ns/iter"
          },
          {
            "name": "cde_update_1k/5",
            "value": 8135256,
            "range": "± 199499",
            "unit": "ns/iter"
          },
          {
            "name": "cde_detect_1k/3",
            "value": 244200,
            "range": "± 6278",
            "unit": "ns/iter"
          },
          {
            "name": "cde_detect_1k/4",
            "value": 218973,
            "range": "± 5406",
            "unit": "ns/iter"
          },
          {
            "name": "cde_detect_1k/5",
            "value": 217528,
            "range": "± 3058",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ostgot116@gmail.com",
            "name": "Asgat Akmaev",
            "username": "0STG0T"
          },
          "committer": {
            "email": "ostgot116@gmail.com",
            "name": "Asgat Akmaev",
            "username": "0STG0T"
          },
          "distinct": true,
          "id": "579d1d0e2f1c689bdbb49ca453d4c429d9caba54",
          "message": "Code cleanup in import_solution\n\nMinor formatting change (no functional changes)",
          "timestamp": "2026-01-30T03:49:20+03:00",
          "tree_id": "c30566aaf1a04f510d867b3cc4fa9faa2485e4b7",
          "url": "https://github.com/0STG0T/jagua-rs-santa2025/commit/579d1d0e2f1c689bdbb49ca453d4c429d9caba54"
        },
        "date": 1769734347626,
        "tool": "cargo",
        "benches": [
          {
            "name": "cde_collect_1k/3",
            "value": 2284227,
            "range": "± 107531",
            "unit": "ns/iter"
          },
          {
            "name": "cde_collect_1k/4",
            "value": 2657020,
            "range": "± 164218",
            "unit": "ns/iter"
          },
          {
            "name": "cde_collect_1k/5",
            "value": 2802753,
            "range": "± 214517",
            "unit": "ns/iter"
          },
          {
            "name": "cde_update_1k/3",
            "value": 2598788,
            "range": "± 287418",
            "unit": "ns/iter"
          },
          {
            "name": "cde_update_1k/4",
            "value": 4534420,
            "range": "± 516336",
            "unit": "ns/iter"
          },
          {
            "name": "cde_update_1k/5",
            "value": 8014578,
            "range": "± 196707",
            "unit": "ns/iter"
          },
          {
            "name": "cde_detect_1k/3",
            "value": 243640,
            "range": "± 6216",
            "unit": "ns/iter"
          },
          {
            "name": "cde_detect_1k/4",
            "value": 219712,
            "range": "± 4508",
            "unit": "ns/iter"
          },
          {
            "name": "cde_detect_1k/5",
            "value": 216767,
            "range": "± 2980",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}