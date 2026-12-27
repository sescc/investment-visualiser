window.SGDATA = {
  "products": {
    "dataset": "products",
    "entries": [
      {
        "id": "p-sgx-stocks",
        "name": "SGX-Listed Shares",
        "category": "Shares & funds",
        "icon": "chart",
        "summary": "Buying individual company shares listed on the Singapore Exchange, like banks, telcos or industrials, gives you a small ownership stake. You make money if the share price rises or the company pays dividends.",
        "analogy": "Like buying a slice of a local bakery — you own a piece of the business and share in its profits or losses.",
        "minAmount": "No fixed minimum — buy in board lots of 100 shares (or odd lots via some brokers), so cost depends on the share price",
        "riskLevel": 3,
        "liquidity": 5,
        "complexity": 2,
        "growthVsDividend": 45,
        "returnDrivers": [
          "capital-growth",
          "dividends"
        ],
        "pros": [
          "Direct ownership recorded in your own name at CDP (if CDP-linked), not just on a broker's books",
          "Highly liquid — trade any business day during market hours",
          "Many SGX blue chips pay regular dividends alongside potential price growth",
          "Wide range of familiar local sectors: banks, REITs, telcos, industrials"
        ],
        "cons": [
          "Concentrated in one company — a single bad result can hit your capital hard",
          "No guaranteed income; dividends can be cut in a downturn",
          "Requires you to research individual companies, which takes time and knowledge",
          "Smaller, less-traded counters can have wide bid-ask spreads"
        ],
        "bestFor": "Beginners who want to learn stock-picking basics and are comfortable researching individual Singapore companies.",
        "eligibility": "18 years old and above, with a Singapore bank account and a CDP account (or a custodian brokerage account).",
        "relatedIds": [
          "m-diy-broker",
          "b-cdp-local",
          "b-custodian-app",
          "p-etf",
          "p-reit"
        ],
        "feeSpecs": [
          {
            "type": "per_trade_pct",
            "market": "SG",
            "sourceUrl": "https://www.moomoo.com/sg/support/topic5_118",
            "hint": "SGX clearing fee % for SGX-listed securities, from moomoo SG's fee schedule ('1.3 Other Fees'), cross-checked against Maybank Securities' schedule (sgx.com never renders for automated browsers)",
            "adapter": "sgx-clearing-fee"
          },
          {
            "type": "per_trade_pct",
            "market": "SG",
            "sourceUrl": "https://www.maybank.com/investment-banking/sg/help_centre/pricing/stocks.page",
            "hint": "SGX trading fee % for SGX-listed securities ('Other Fees for Trades done in Singapore market'), cross-checked against moomoo SG's schedule",
            "adapter": "sgx-clearing-fee"
          }
        ],
        "fees": [
          {
            "type": "per_trade_pct",
            "market": "SG",
            "group": "exchange",
            "value": 0.0325,
            "currency": "PCT",
            "label": "SGX clearing fee",
            "note": "Charged by SGX on every trade of SGX-listed securities, passed on at cost by all brokers (GST may apply). Read from moomoo SG's fee schedule and cross-checked against Maybank Securities' — both must agree. Structured warrants/DLCs differ.",
            "source": "https://www.moomoo.com/sg/support/topic5_118",
            "asOf": "2026-12-28",
            "adapter": "sgx-clearing-fee",
            "lastRunOk": true
          },
          {
            "type": "per_trade_pct",
            "market": "SG",
            "group": "exchange",
            "value": 0.0075,
            "currency": "PCT",
            "label": "SGX trading fee",
            "note": "Charged by SGX on every trade of SGX-listed securities, passed on at cost by all brokers (GST may apply). Read from moomoo SG's fee schedule and cross-checked against Maybank Securities' — both must agree. Structured warrants/DLCs differ.",
            "source": "https://www.moomoo.com/sg/support/topic5_118",
            "asOf": "2026-12-28",
            "adapter": "sgx-clearing-fee",
            "lastRunOk": true
          }
        ],
        "providers": [],
        "steps": [
          {
            "title": "Open a CDP account",
            "detail": "Set up a free Central Depository account (Singpass MyInfo makes this quick) to hold SGX shares in your own name.",
            "link": "https://investors.sgx.com/cdp-account-opening/"
          },
          {
            "title": "Open a brokerage account",
            "detail": "Choose an SGX member broker — CDP-linked or custodian — and complete their online account opening.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          },
          {
            "title": "Fund your account",
            "detail": "Transfer money via PayNow, FAST or GIRO into your brokerage account before you can place orders.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          },
          {
            "title": "Research and pick a stock",
            "detail": "Check the company's financials, dividend history and business before buying.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          },
          {
            "title": "Place your order",
            "detail": "Search the stock's SGX ticker, choose the number of shares (a board lot of 100, or an odd lot) and submit a buy order during market hours.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          },
          {
            "title": "Track your holdings",
            "detail": "View your shareholdings and statements through the CDP Internet portal.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          }
        ],
        "officialLink": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
      },
      {
        "id": "p-us-hk-stocks",
        "name": "US & Hong Kong-Listed Shares",
        "category": "Shares & funds",
        "icon": "globe",
        "summary": "Buying shares of companies listed on US exchanges or the Hong Kong Stock Exchange through a Singapore broker with international market access, giving exposure to global giants not available on SGX.",
        "analogy": "Like ordering from an overseas online store — you get access to a much bigger range, but pay a currency-conversion 'shipping fee' along the way.",
        "minAmount": "Varies — see official page",
        "riskLevel": 4,
        "liquidity": 5,
        "complexity": 3,
        "growthVsDividend": 75,
        "returnDrivers": [
          "capital-growth",
          "dividends"
        ],
        "pros": [
          "Access to global sectors and companies not listed in Singapore, such as large technology names",
          "US market has deep liquidity and evening trading hours in Singapore time",
          "Diversifies your portfolio beyond the small Singapore market",
          "Many brokers now offer fractional shares, lowering the entry cost"
        ],
        "cons": [
          "Currency conversion (SGD to USD/HKD) adds an FX spread cost on every trade",
          "Shares are usually held in the broker's name (custodian/nominee), not directly in your own name",
          "US market hours fall late at night in Singapore",
          "Foreign withholding tax may apply to dividends"
        ],
        "bestFor": "Investors who want exposure to global companies and are comfortable with currency risk and custodian (rather than CDP) share holding.",
        "eligibility": "18 years old and above; a brokerage account with international market access (custodian or CDP-linked broker offering US/HK trading).",
        "relatedIds": [
          "m-diy-broker",
          "b-custodian-app",
          "b-international",
          "p-etf"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [],
        "steps": [
          {
            "title": "Open a brokerage account with US/HK market access",
            "detail": "Pick a custodian broker (or CDP-linked broker with foreign market access) and complete online onboarding.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          },
          {
            "title": "Fund your account and convert currency",
            "detail": "Move SGD into your account, then convert to USD or HKD, or fund directly in foreign currency if supported.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          },
          {
            "title": "Research the company",
            "detail": "Overseas companies report under different accounting and disclosure standards from SGX-listed firms — read up before buying.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          },
          {
            "title": "Place your order during local market hours",
            "detail": "US and HK markets have their own trading hours, which differ from SGX and from each other.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          },
          {
            "title": "Understand tax and dividend withholding differences",
            "detail": "Foreign dividends may have withholding tax deducted before you receive them.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          }
        ],
        "officialLink": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
      },
      {
        "id": "p-etf",
        "name": "Exchange-Traded Funds (ETFs)",
        "category": "Shares & funds",
        "icon": "basket",
        "summary": "A basket of many stocks or bonds bundled into a single fund that trades on the exchange just like a share, giving instant diversification in one purchase. Most ETFs track an index, so fees are usually lower than actively managed funds.",
        "analogy": "Like buying a fruit basket instead of picking one fruit at a time — you get a mix in a single purchase.",
        "minAmount": "Price of 1 unit — many popular Singapore-listed ETFs trade under S$300 per unit",
        "riskLevel": 3,
        "liquidity": 5,
        "complexity": 2,
        "growthVsDividend": 55,
        "returnDrivers": [
          "capital-growth",
          "dividends"
        ],
        "pros": [
          "Instant diversification across many companies or bonds in one trade",
          "Generally lower ongoing fees than actively managed unit trusts",
          "Trades throughout the day like a stock, so you can buy or sell anytime the market is open",
          "Good building block for beginners who don't want to pick individual stocks"
        ],
        "cons": [
          "Still moves with the market — an index ETF falls when the index falls",
          "Some ETFs use derivatives (synthetic replication), which adds extra counterparty risk",
          "Trading costs (brokerage plus spread) apply on every buy/sell, which adds up for small frequent trades",
          "Not principal-guaranteed — you can still lose money"
        ],
        "bestFor": "Beginners who want diversified market exposure without researching individual companies.",
        "eligibility": "18 years old and above with a CDP or brokerage account; some ETFs (classified as SIPs) may require a Customer Knowledge Assessment.",
        "relatedIds": [
          "m-diy-broker",
          "m-robo",
          "b-cdp-local",
          "p-sgx-stocks",
          "p-unit-trust"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [],
        "steps": [
          {
            "title": "Learn how ETFs work",
            "detail": "Understand index tracking and the difference between cash-based (physical) and synthetic replication.",
            "link": "https://www.moneysense.gov.sg/guide-to-etfs-understanding-exchange-traded-funds/"
          },
          {
            "title": "Pick an index or theme",
            "detail": "Common starting points are broad market indices, such as the Straits Times Index or a global index.",
            "link": "https://www.moneysense.gov.sg/guide-to-etfs-understanding-exchange-traded-funds/"
          },
          {
            "title": "Open a CDP or brokerage account",
            "detail": "You'll need this to hold SGX-listed ETFs in your name or via your broker.",
            "link": "https://investors.sgx.com/cdp-account-opening/"
          },
          {
            "title": "Check the ETF's expense ratio and tracking error",
            "detail": "Lower ongoing costs and tighter index tracking are generally better for a beginner.",
            "link": "https://www.moneysense.gov.sg/guide-to-etfs-understanding-exchange-traded-funds/"
          },
          {
            "title": "Place your buy order",
            "detail": "Search the ETF's ticker and buy through your broker just like a normal stock.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          }
        ],
        "officialLink": "https://www.moneysense.gov.sg/guide-to-etfs-understanding-exchange-traded-funds/"
      },
      {
        "id": "p-reit",
        "name": "Singapore REITs (S-REITs)",
        "category": "Shares & funds",
        "icon": "building",
        "summary": "Real Estate Investment Trusts pool money from many investors to own income-producing properties like malls, offices or warehouses, and are required by regulation to distribute most of their taxable income to unitholders regularly.",
        "analogy": "Like being a landlord for a shopping mall or office tower without ever having to fix a leaking pipe — a professional manager runs the property for you.",
        "minAmount": "Price of 1 board lot (100 units) — varies by REIT",
        "riskLevel": 3,
        "liquidity": 4,
        "complexity": 2,
        "growthVsDividend": 30,
        "returnDrivers": [
          "dividends",
          "capital-growth"
        ],
        "pros": [
          "Regular, often quarterly or half-yearly, cash distributions",
          "Exposure to real estate without the large capital needed to buy property directly",
          "Traded on SGX, so much more liquid than owning physical property",
          "Professionally managed — no landlord duties for you"
        ],
        "cons": [
          "Sensitive to interest rates — rising rates can pressure REIT prices and borrowing costs",
          "Distributions are not guaranteed and can be cut if rental income or occupancy falls",
          "Concentration risk if a REIT depends heavily on one property type or tenant",
          "Some REITs use significant leverage (gearing), which adds risk"
        ],
        "bestFor": "Beginners seeking regular income and property exposure without the capital and hassle of direct property ownership.",
        "eligibility": "18 years old and above with a CDP or brokerage account.",
        "relatedIds": [
          "m-diy-broker",
          "b-cdp-local",
          "p-property",
          "p-sgx-stocks"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [],
        "steps": [
          {
            "title": "Learn how REITs are structured",
            "detail": "Understand the roles of the trustee, manager and sponsor, and how the distribution policy works.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-real-estate-investment-trusts-reits/"
          },
          {
            "title": "Check the REIT's property portfolio and gearing",
            "detail": "Look at what kind of properties it owns and how much debt it carries.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-real-estate-investment-trusts-reits/"
          },
          {
            "title": "Open a CDP or brokerage account",
            "detail": "Needed to hold SGX-listed REIT units.",
            "link": "https://investors.sgx.com/cdp-account-opening/"
          },
          {
            "title": "Review the distribution yield and history",
            "detail": "Check how consistent past distributions have been, not just the latest headline yield.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-real-estate-investment-trusts-reits/"
          },
          {
            "title": "Place your buy order for a board lot",
            "detail": "Buy 100 units (one board lot) or more through your broker, just like a stock.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          }
        ],
        "officialLink": "https://www.moneysense.gov.sg/investments/understanding-real-estate-investment-trusts-reits/"
      },
      {
        "id": "p-unit-trust",
        "name": "Unit Trusts / Mutual Funds",
        "category": "Shares & funds",
        "icon": "briefcase",
        "summary": "A professionally managed fund that pools your money with other investors to buy a diversified portfolio of stocks, bonds or other assets, priced once a day at its net asset value rather than traded continuously like a stock.",
        "analogy": "Like joining a group tour where a professional guide (the fund manager) picks the itinerary for everyone's pooled money, and charges a fee for the service.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 3,
        "complexity": 2,
        "growthVsDividend": 50,
        "returnDrivers": [
          "capital-growth",
          "dividends"
        ],
        "pros": [
          "Professional fund manager makes the buy/sell decisions for you",
          "Diversification across many holdings in a single purchase",
          "Wide choice of strategies — regional, sector, income-focused and more",
          "Regular savings plans let you invest small fixed amounts monthly"
        ],
        "cons": [
          "Sales charges and annual management fees reduce your net return, whether the fund gains or loses",
          "Actively managed funds often underperform a comparable low-cost index ETF after fees",
          "Priced only once a day, so you can't react to intraday price moves",
          "Not principal-guaranteed — you can lose money"
        ],
        "bestFor": "Beginners who prefer a professionally managed, diversified option and are comfortable paying for that management.",
        "eligibility": "18 years old and above; available via banks, fund platforms and financial advisers, or with CPF/SRS funds subject to approved fund lists.",
        "relatedIds": [
          "m-fund-platform",
          "m-bank-unit-trust",
          "m-financial-adviser",
          "p-etf",
          "p-cash-mgmt"
        ],
        "feeSpecs": [
          {
            "type": "other",
            "market": "SG",
            "sourceUrl": "https://www.moneysense.gov.sg/unit-trusts-guide/",
            "hint": "Typical initial sales/subscription charge % range and annual management fee % range for unit trusts quoted in the guide",
            "adapter": "unit-trust-fees"
          }
        ],
        "fees": [
          {
            "type": "other",
            "market": "SG",
            "value": 5,
            "currency": "PCT",
            "label": "Typical initial sales charge (subscription fee): 1.5%–5% of investment (upper bound shown)",
            "asOf": "2026-12-21",
            "source": "https://www.moneysense.gov.sg/unit-trusts-guide/",
            "adapter": "unit-trust-fees",
            "lastRunOk": false
          }
        ],
        "providers": [],
        "steps": [
          {
            "title": "Understand how unit trusts are priced and charged",
            "detail": "Learn about net asset value (NAV) pricing, sales charge and annual management fee.",
            "link": "https://www.moneysense.gov.sg/unit-trusts-guide/"
          },
          {
            "title": "Clarify your investment objective and risk appetite",
            "detail": "Match the fund's strategy — equity, bond or balanced — to your own goals.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-unit-trusts/"
          },
          {
            "title": "Compare funds and platforms",
            "detail": "Fees for the same fund can differ across bank, platform or adviser channels.",
            "link": "https://www.moneysense.gov.sg/unit-trusts-guide/"
          },
          {
            "title": "Read the fund's Product Highlights Sheet and factsheet",
            "detail": "Check past performance, top holdings and the total expense ratio before investing.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-unit-trusts/"
          },
          {
            "title": "Open an account with a fund platform, bank or adviser",
            "detail": "Some platforms also accept Supplementary Retirement Scheme (SRS) funds.",
            "link": "https://www.moneysense.gov.sg/unit-trusts-guide/"
          },
          {
            "title": "Invest a lump sum or set up a regular savings plan",
            "detail": "Regular plans let you invest a fixed amount monthly, smoothing out price swings over time.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-unit-trusts/"
          }
        ],
        "officialLink": "https://www.moneysense.gov.sg/investments/understanding-unit-trusts/"
      },
      {
        "id": "p-ssb",
        "name": "Singapore Savings Bonds (SSB)",
        "category": "Bonds & cash",
        "icon": "shield",
        "summary": "A government-backed bond you can buy in small amounts and redeem any month without penalty, with interest that steps up the longer you hold it. It's designed as a safe, flexible way for individuals to save.",
        "analogy": "Like a savings account from the government that pays a bit more the longer you leave your money untouched, and you can take it out anytime.",
        "minAmount": "S$500 minimum, in multiples of S$500; maximum S$200,000 per individual (mas.gov.sg)",
        "riskLevel": 1,
        "liquidity": 3,
        "complexity": 1,
        "growthVsDividend": 0,
        "returnDrivers": [
          "interest"
        ],
        "pros": [
          "Backed by the Singapore Government — among the safest investments available",
          "Redeem in any month with no penalty and get back your full principal plus accrued interest",
          "Low S$500 entry point, accessible to almost any beginner",
          "Interest step-up rewards you for holding longer, without locking you in"
        ],
        "cons": [
          "Returns are modest compared to stocks or REITs — pure capital preservation, no growth",
          "A transaction fee is charged for every application, whether or not you're allotted",
          "Popular issues can be oversubscribed, so you may not get your full applied amount",
          "An individual holding cap limits how much you can park here"
        ],
        "bestFor": "Beginners building an emergency fund or safe base, and anyone wanting a no-lock-in alternative to fixed deposits.",
        "eligibility": "Individuals 18 years old and above, including non-residents; requires a CDP account (for cash) or an SRS account (for SRS funds).",
        "relatedIds": [
          "m-atm-internet-banking",
          "m-srs",
          "b-cdp-local",
          "p-tbill",
          "p-fixed-deposit"
        ],
        "feeSpecs": [
          {
            "type": "transaction_flat",
            "market": "SG",
            "sourceUrl": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy",
            "hint": "Non-refundable transaction fee charged by the bank for each SSB application, shown in the 'Fees' row of the Key Details table",
            "adapter": "mas-ssb-fee"
          },
          {
            "type": "yield_pct",
            "market": "SG",
            "sourceUrl": "https://eservices.mas.gov.sg/statistics/fdanet/StepUpInterest.aspx",
            "hint": "Latest SSB issue's 10-year average return / first-year interest rate, from the SSB Interest Rates eService (the mas.gov.sg overview page has no live rate table)",
            "adapter": "mas-ssb-yield"
          }
        ],
        "fees": [
          {
            "type": "transaction_flat",
            "market": "SG",
            "value": 2,
            "currency": "SGD",
            "label": "Non-refundable transaction fee per SSB application (ATM or internet banking)",
            "asOf": "2026-12-28",
            "source": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy",
            "adapter": "mas-ssb-fee",
            "lastRunOk": true
          },
          {
            "type": "yield_pct",
            "market": "SG",
            "value": 2.39,
            "currency": "PCT",
            "label": "10-year average p.a. return, SSB GX26120A (issue date 1 December 2026)",
            "asOf": "2026-12-28",
            "source": "https://eservices.mas.gov.sg/statistics/fdanet/StepUpInterest.aspx",
            "adapter": "mas-ssb-yield",
            "lastRunOk": true
          },
          {
            "type": "yield_pct",
            "market": "SG",
            "value": 1.83,
            "currency": "PCT",
            "label": "Year 1 interest rate, SSB GX26120A (issue date 1 December 2026)",
            "asOf": "2026-12-28",
            "source": "https://eservices.mas.gov.sg/statistics/fdanet/StepUpInterest.aspx",
            "adapter": "mas-ssb-yield",
            "lastRunOk": true
          }
        ],
        "providers": [],
        "steps": [
          {
            "title": "Open a CDP account with Direct Crediting Service",
            "detail": "Needed so SSB interest is paid straight into your bank account.",
            "link": "https://investors.sgx.com/cdp-account-opening/"
          },
          {
            "title": "Check this month's bond details",
            "detail": "Each month's SSB has its own 10-year step-up interest schedule; check the latest issue before applying.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/singapore-savings-bonds"
          },
          {
            "title": "Apply via ATM or internet banking",
            "detail": "Apply through DBS/POSB, OCBC or UOB during the monthly application window, which opens on the 1st business day and closes on the 4th-last business day of the month.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy"
          },
          {
            "title": "Wait for allotment",
            "detail": "Results are posted around the 3rd-last business day of the month; oversubscribed months may be pro-rated so you don't get your full applied amount.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy"
          },
          {
            "title": "Track and redeem anytime",
            "detail": "Use the My Savings Bonds portal or your bank to redeem; funds are returned the following month with no penalty.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy"
          }
        ],
        "officialLink": "https://www.mas.gov.sg/bonds-and-bills/singapore-savings-bonds"
      },
      {
        "id": "p-tbill",
        "name": "Singapore T-Bills (6-Month & 1-Year)",
        "category": "Bonds & cash",
        "icon": "bill",
        "summary": "Short-term Singapore Government debt sold at a discount to face value — you get the full face value back at maturity, either 6 months or 1 year later. They're bought at auction and the return is locked in once you're allotted.",
        "analogy": "Like buying a S$100 government IOU for S$98 today, and getting the full S$100 back in 6 months or a year — the S$2 gap is your return.",
        "minAmount": "Varies — see official page",
        "riskLevel": 1,
        "liquidity": 2,
        "complexity": 2,
        "growthVsDividend": 0,
        "returnDrivers": [
          "interest"
        ],
        "pros": [
          "Backed by the Singapore Government — extremely low default risk",
          "Short 6-month or 1-year tenor gives flexibility to reinvest often",
          "Can be bought with cash, SRS or CPFIS-OA funds",
          "Yield is locked in at auction, so you know your return upfront if held to maturity"
        ],
        "cons": [
          "Money is tied up until maturity — selling early on the secondary market may fetch a lower price",
          "Yields move with each auction, so you can't predict future T-bill returns",
          "No capital growth — return is limited to the fixed discount",
          "Bidding too high a yield risks not being fully allotted"
        ],
        "bestFor": "Beginners who want a short-term, safe place to park cash with a known return, rolling over every few months.",
        "eligibility": "Individuals 18 years old and above with a CDP/bank account; also usable with SRS or CPFIS-OA funds.",
        "relatedIds": [
          "m-atm-internet-banking",
          "m-cpfis-oa",
          "m-srs",
          "p-ssb",
          "p-sgs-bond"
        ],
        "feeSpecs": [
          {
            "type": "yield_pct",
            "market": "SG",
            "sourceUrl": "https://eservices.mas.gov.sg/statistics/fdanet/TreasuryBillAuctions.aspx",
            "hint": "Cut-off yield (%) of the most recent 6-month T-bill auction result",
            "adapter": "mas-tbill-yield"
          }
        ],
        "fees": [
          {
            "type": "yield_pct",
            "market": "SG",
            "value": 2.18,
            "currency": "PCT",
            "label": "6-month T-bill cut-off yield, BS26125F (auction 17/12/2026)",
            "asOf": "2026-12-28",
            "source": "https://eservices.mas.gov.sg/statistics/fdanet/TreasuryBillAuctions.aspx",
            "adapter": "mas-tbill-yield",
            "lastRunOk": true
          }
        ],
        "providers": [],
        "steps": [
          {
            "title": "Check the auction calendar",
            "detail": "6-month T-bills are auctioned roughly every 2 weeks and 1-year T-bills quarterly.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/singapore-government-t-bills-information-for-individuals"
          },
          {
            "title": "Decide cash, SRS or CPFIS-OA",
            "detail": "Each route needs a different account and bank, and different in-person or online application steps.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-government-securities/buy-sgs-bonds-and-t-bills-at-auction-for-individuals"
          },
          {
            "title": "Submit a non-competitive or competitive bid",
            "detail": "Non-competitive bids accept the auction's average yield; competitive bids set your own minimum acceptable yield.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-government-securities/buy-sgs-bonds-and-t-bills-at-auction-for-individuals"
          },
          {
            "title": "Wait for the auction result",
            "detail": "Check the cut-off yield and whether your bid was allotted.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/auctions-and-issuance-calendar/auction-t-bill"
          },
          {
            "title": "Hold to maturity or sell on the secondary market",
            "detail": "You receive the face value at maturity, or you can sell earlier through your bank.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-government-securities/buy-sgs-bonds-and-t-bills-at-auction-for-individuals"
          }
        ],
        "officialLink": "https://www.mas.gov.sg/bonds-and-bills/singapore-government-t-bills-information-for-individuals"
      },
      {
        "id": "p-sgs-bond",
        "name": "Singapore Government Securities (SGS) Bonds",
        "category": "Bonds & cash",
        "icon": "landmark",
        "summary": "Longer-dated Singapore Government bonds, from 2 to 50 years, that pay a fixed coupon every 6 months until maturity, when you get your principal back. They're the longer-term cousin of T-bills.",
        "analogy": "Like lending money to the government for a set number of years in exchange for a fixed twice-yearly interest payment, with your original sum returned at the end.",
        "minAmount": "Varies — see official page",
        "riskLevel": 2,
        "liquidity": 2,
        "complexity": 3,
        "growthVsDividend": 5,
        "returnDrivers": [
          "coupon"
        ],
        "pros": [
          "Backed by the Singapore Government — very low default risk",
          "Fixed coupon gives predictable income over the bond's life",
          "Range of tenors, from 2 to 50 years, to match different time horizons",
          "Can be bought with cash, SRS or CPFIS funds"
        ],
        "cons": [
          "Bond prices fall if interest rates rise, so selling before maturity may mean a loss",
          "Longer tenors lock up your capital for a long time",
          "Fixed coupon means no upside if rates or inflation later rise",
          "Less flexible than SSB, which allows penalty-free monthly redemption"
        ],
        "bestFor": "Investors wanting predictable, long-term income with very low credit risk, who plan to hold to maturity.",
        "eligibility": "Individuals 18 years old and above; can use cash, SRS or CPFIS (OA/SA) funds depending on the purchase channel.",
        "relatedIds": [
          "m-cpfis-oa",
          "m-cpfis-sa",
          "m-srs",
          "p-tbill",
          "p-corp-bond"
        ],
        "feeSpecs": [
          {
            "type": "yield_pct",
            "market": "SG",
            "sourceUrl": "https://eservices.mas.gov.sg/statistics/fdanet/BondAuctions.aspx",
            "hint": "Latest SGS bond auction cut-off yield, for whichever tenor was most recently auctioned",
            "adapter": "mas-sgs-yield"
          }
        ],
        "fees": [
          {
            "type": "yield_pct",
            "market": "SG",
            "value": 2.09,
            "currency": "PCT",
            "label": "5-year SGS bond cut-off yield, N526100H (auction 28/10/2026)",
            "asOf": "2026-12-28",
            "source": "https://eservices.mas.gov.sg/statistics/fdanet/BondAuctions.aspx",
            "adapter": "mas-sgs-yield",
            "lastRunOk": true
          }
        ],
        "providers": [],
        "steps": [
          {
            "title": "Learn how SGS bonds work",
            "detail": "Understand coupon payments, tenor and the price-yield relationship.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/singapore-government-bonds-information-for-individuals"
          },
          {
            "title": "Check the issuance calendar",
            "detail": "SGS bonds are auctioned periodically across different tenors throughout the year.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/auctions-and-issuance-calendar"
          },
          {
            "title": "Apply via your bank or CPFIS/SRS operator",
            "detail": "Cash, SRS and CPFIS-OA/SA each have their own application channel and bank.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-government-securities/buy-sgs-bonds-and-t-bills-at-auction-for-individuals"
          },
          {
            "title": "Decide competitive or non-competitive bidding",
            "detail": "Non-competitive bids accept the auction average; competitive bids set a minimum yield you're willing to accept.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-government-securities/buy-sgs-bonds-and-t-bills-at-auction-for-individuals"
          },
          {
            "title": "Hold to collect coupons, or trade on the secondary market",
            "detail": "You can also buy or sell existing SGS bonds through your bank before maturity.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/singapore-government-bonds-information-for-individuals"
          }
        ],
        "officialLink": "https://www.mas.gov.sg/bonds-and-bills/singapore-government-bonds-information-for-individuals"
      },
      {
        "id": "p-corp-bond",
        "name": "Corporate & Retail Bonds",
        "category": "Bonds & cash",
        "icon": "bill",
        "summary": "Bonds issued by companies rather than the government, paying a fixed or floating coupon. Some are listed on SGX in retail-friendly board lots as small as S$1,000; others are sold only to institutions with higher minimums.",
        "analogy": "Like lending money directly to a company in exchange for regular interest payments — your risk depends on how likely that company is to repay you.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 3,
        "complexity": 3,
        "growthVsDividend": 10,
        "returnDrivers": [
          "coupon"
        ],
        "pros": [
          "Generally pays a higher coupon than government bonds, to compensate for extra risk",
          "SGX-listed retail bonds can be bought in small lots through a normal brokerage account",
          "Regular, predictable coupon income if the issuer stays solvent",
          "Bond ETFs offer instant diversification across many issuers for a lower entry cost"
        ],
        "cons": [
          "Credit risk — the company could default and you may lose part or all of your capital",
          "Fewer retail-accessible corporate bonds are listed on SGX compared to stocks",
          "Bond prices can fall if interest rates rise or the issuer's credit quality worsens",
          "A higher-yielding bond usually signals higher risk, not a 'free' extra return"
        ],
        "bestFor": "Investors comfortable assessing credit risk who want more income than government bonds, as part of a diversified fixed-income allocation.",
        "eligibility": "18 years old and above with a CDP/brokerage account for SGX-listed retail bonds; some corporate bonds are restricted to accredited or institutional investors.",
        "relatedIds": [
          "m-diy-broker",
          "b-cdp-local",
          "p-sgs-bond",
          "p-unit-trust"
        ],
        "feeSpecs": [
          {
            "type": "per_trade_pct",
            "market": "SG",
            "sourceUrl": "https://www.moomoo.com/sg/support/topic5_118",
            "hint": "SGX clearing fee % for SGX-listed securities incl. retail bonds, from moomoo SG's fee schedule, cross-checked against Maybank Securities' schedule (sgx.com never renders for automated browsers)",
            "adapter": "sgx-clearing-fee"
          },
          {
            "type": "per_trade_pct",
            "market": "SG",
            "sourceUrl": "https://www.maybank.com/investment-banking/sg/help_centre/pricing/stocks.page",
            "hint": "SGX trading fee % for SGX-listed securities incl. retail bonds, cross-checked against moomoo SG's schedule",
            "adapter": "sgx-clearing-fee"
          }
        ],
        "fees": [
          {
            "type": "per_trade_pct",
            "market": "SG",
            "group": "exchange",
            "value": 0.0325,
            "currency": "PCT",
            "label": "SGX clearing fee",
            "note": "Charged by SGX on every trade of SGX-listed securities, passed on at cost by all brokers (GST may apply). Read from moomoo SG's fee schedule and cross-checked against Maybank Securities' — both must agree. Structured warrants/DLCs differ.",
            "source": "https://www.moomoo.com/sg/support/topic5_118",
            "asOf": "2026-12-28",
            "adapter": "sgx-clearing-fee",
            "lastRunOk": true
          },
          {
            "type": "per_trade_pct",
            "market": "SG",
            "group": "exchange",
            "value": 0.0075,
            "currency": "PCT",
            "label": "SGX trading fee",
            "note": "Charged by SGX on every trade of SGX-listed securities, passed on at cost by all brokers (GST may apply). Read from moomoo SG's fee schedule and cross-checked against Maybank Securities' — both must agree. Structured warrants/DLCs differ.",
            "source": "https://www.moomoo.com/sg/support/topic5_118",
            "asOf": "2026-12-28",
            "adapter": "sgx-clearing-fee",
            "lastRunOk": true
          }
        ],
        "providers": [],
        "steps": [
          {
            "title": "Learn the basics of bonds and credit risk",
            "detail": "Understand coupons, credit ratings and default risk before buying.",
            "link": "https://www.moneysense.gov.sg/understanding-bonds/"
          },
          {
            "title": "Check which retail bonds or bond ETFs are listed on SGX",
            "detail": "Retail bonds trade in board lots, often S$1,000; bond ETFs trade in single units.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          },
          {
            "title": "Assess the issuer's credit quality",
            "detail": "Look at the issuer's credit rating and financial health, not just the headline coupon rate.",
            "link": "https://www.moneysense.gov.sg/understanding-bonds/"
          },
          {
            "title": "Buy through your CDP-linked brokerage account",
            "detail": "Place an order for the bond or bond ETF just like a stock.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          },
          {
            "title": "Hold for coupons or trade before maturity",
            "detail": "Track coupon payment dates and the bond's price on the secondary market.",
            "link": "https://www.moneysense.gov.sg/understanding-bonds/"
          }
        ],
        "officialLink": "https://www.moneysense.gov.sg/understanding-bonds/"
      },
      {
        "id": "p-fixed-deposit",
        "name": "Fixed Deposits",
        "category": "Bonds & cash",
        "icon": "bank",
        "summary": "Locking a lump sum with a bank for a fixed period in exchange for a guaranteed interest rate, with your principal protected by Singapore's deposit insurance scheme up to the coverage limit.",
        "analogy": "Like agreeing not to touch a chunk of your savings for a set number of months, and the bank pays you a small thank-you in return.",
        "minAmount": "Varies — see official page (banks each set their own minimum placement amount)",
        "riskLevel": 1,
        "liquidity": 2,
        "complexity": 1,
        "growthVsDividend": 0,
        "returnDrivers": [
          "interest"
        ],
        "pros": [
          "Principal is protected under the SDIC Deposit Insurance Scheme, up to the coverage limit per bank",
          "Interest rate is guaranteed and known upfront for the full tenor",
          "Very simple to open, often instantly via internet banking",
          "Wide range of tenors, from 1 month to a few years, to match your needs"
        ],
        "cons": [
          "Breaking the deposit early usually forfeits most or all of the promised interest",
          "Returns don't always keep pace with inflation",
          "Foreign-currency fixed deposits are not covered by SDIC insurance",
          "No capital growth potential — purely a place to earn interest safely"
        ],
        "bestFor": "Beginners parking a lump sum they won't need for a fixed period and want a guaranteed, simple return.",
        "eligibility": "Available to anyone with a bank account at a participating bank; some promotional rates require new funds or a minimum tenor.",
        "relatedIds": [
          "m-bank-rsp",
          "b-bank-integrated",
          "p-ssb",
          "p-cash-mgmt"
        ],
        "feeSpecs": [
          {
            "type": "yield_pct",
            "market": "SG",
            "sourceUrl": "https://www.dbs.com.sg/personal/rates-online/fixed-deposit-rate-singapore-dollar.page",
            "hint": "DBS New Placements board-rate table, 12 mths row, smallest (S$1,000-S$9,999) tier",
            "adapter": "fixed-deposit-boards"
          },
          {
            "type": "yield_pct",
            "market": "SG",
            "sourceUrl": "https://www.ocbc.com/personal-banking/deposits/fixed-deposit-sgd-interest-rates.page",
            "hint": "OCBC SGD Time Deposit board-rate table, 12-month row, S$5,000-S$20,000 tier",
            "adapter": "fixed-deposit-boards"
          },
          {
            "type": "yield_pct",
            "market": "SG",
            "sourceUrl": "https://www.uob.com.sg/personal/online-rates/singapore-dollar-time-fixed-deposit-rates.page",
            "hint": "UOB \"Board Rates\" table (distinct from the Promotion table above it), 12-month row, Below S$50,000 tier",
            "adapter": "fixed-deposit-boards"
          }
        ],
        "fees": [
          {
            "type": "yield_pct",
            "market": "SG",
            "value": 1,
            "currency": "PCT",
            "label": "DBS 12-month board rate",
            "note": "Board (non-promotional) rate, entry/smallest deposit tier — larger placements may get a different rate (see page). S$1,000-S$9,999 tier.",
            "source": "https://www.dbs.com.sg/personal/rates-online/fixed-deposit-rate-singapore-dollar.page",
            "asOf": "2026-12-28",
            "adapter": "fixed-deposit-boards",
            "lastRunOk": true
          },
          {
            "type": "yield_pct",
            "market": "SG",
            "value": 0.5,
            "currency": "PCT",
            "label": "OCBC 12-month board rate",
            "note": "Board (non-promotional) rate, entry/smallest deposit tier — larger placements may get a different rate (see page). S$5,000-S$20,000 tier.",
            "source": "https://www.ocbc.com/personal-banking/deposits/fixed-deposit-sgd-interest-rates.page",
            "asOf": "2026-12-28",
            "adapter": "fixed-deposit-boards",
            "lastRunOk": true
          },
          {
            "type": "yield_pct",
            "market": "SG",
            "value": 1,
            "currency": "PCT",
            "label": "UOB 12-month board rate",
            "note": "Board (non-promotional) rate, entry/smallest deposit tier — larger placements may get a different rate (see page). Below S$50,000 tier.",
            "source": "https://www.uob.com.sg/personal/online-rates/singapore-dollar-time-fixed-deposit-rates.page",
            "asOf": "2026-12-28",
            "adapter": "fixed-deposit-boards",
            "lastRunOk": true
          }
        ],
        "providers": [],
        "steps": [
          {
            "title": "Compare rates across banks",
            "detail": "Fixed deposit rates vary by bank, tenor and promotion, so it pays to shop around.",
            "link": "https://eservices.mas.gov.sg/Statistics/msb/InterestRatesOfBanksAndFinanceCompanies.aspx"
          },
          {
            "title": "Check the deposit insurance coverage",
            "detail": "Confirm the bank is a Deposit Insurance Scheme member and understand the per-bank coverage limit.",
            "link": "https://www.sdic.org.sg/di_faq/"
          },
          {
            "title": "Choose your tenor and amount",
            "detail": "Match the lock-in period to when you'll actually need the money.",
            "link": "https://www.sdic.org.sg/di_faq/"
          },
          {
            "title": "Open the fixed deposit",
            "detail": "Apply via your bank's internet banking, mobile app, or at a branch.",
            "link": "https://eservices.mas.gov.sg/Statistics/msb/InterestRatesOfBanksAndFinanceCompanies.aspx"
          },
          {
            "title": "Track maturity and renew or withdraw",
            "detail": "Decide whether to roll over into a new fixed deposit or withdraw at maturity.",
            "link": "https://www.sdic.org.sg/di_faq/"
          }
        ],
        "officialLink": "https://www.sdic.org.sg/di_faq/"
      },
      {
        "id": "p-cash-mgmt",
        "name": "Cash Management Accounts",
        "category": "Bonds & cash",
        "icon": "wallet",
        "summary": "Accounts offered by robo-advisors, banks and brokerages that invest your idle cash into low-risk money market or short-term bond funds, aiming for a better return than a savings account while staying easy to withdraw.",
        "analogy": "Like parking your spare cash with a slightly more hardworking cousin of a savings account — a bit more return, a very small amount of extra risk.",
        "minAmount": "Varies — see official page",
        "riskLevel": 2,
        "liquidity": 4,
        "complexity": 2,
        "growthVsDividend": 5,
        "returnDrivers": [
          "interest"
        ],
        "pros": [
          "Typically no lock-in — withdraw within a few business days",
          "Historically higher yield than a basic bank savings account",
          "Low minimum investment, often S$1 or S$0 to start",
          "Diversified across many short-term, high-quality debt instruments"
        ],
        "cons": [
          "Not principal-guaranteed and not covered by SDIC deposit insurance, unlike a bank fixed deposit",
          "Yield can fall as interest rates fall, unlike a fixed deposit's locked-in rate",
          "The underlying fund could in theory face liquidity stress in extreme market conditions",
          "Marketed as 'cash-like' but is technically a market investment, not a deposit"
        ],
        "bestFor": "Beginners wanting a flexible, higher-yielding home for emergency funds or cash waiting to be invested.",
        "eligibility": "18 years old and above; available through robo-advisor, bank or brokerage platforms offering these accounts.",
        "relatedIds": [
          "m-robo",
          "m-fund-platform",
          "p-fixed-deposit",
          "p-unit-trust"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [],
        "steps": [
          {
            "title": "Understand what's under the hood",
            "detail": "These accounts invest in money market or short-term bond funds, which are unit trusts, not bank deposits.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-unit-trusts/"
          },
          {
            "title": "Compare providers' yields and access speed",
            "detail": "Check the fund's recent yield and how many business days withdrawals typically take.",
            "link": "https://www.moneysense.gov.sg/unit-trusts-guide/"
          },
          {
            "title": "Check whether it's SDIC-insured",
            "detail": "Most cash management accounts are investments, not insured bank deposits — confirm before assuming protection.",
            "link": "https://www.sdic.org.sg/di_faq/"
          },
          {
            "title": "Open the account via the provider's app or website",
            "detail": "Sign up and fund the account, usually via instant bank transfer or PayNow.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-unit-trusts/"
          },
          {
            "title": "Monitor and withdraw as needed",
            "detail": "Track your balance and yield; withdrawals typically settle within a few business days.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-unit-trusts/"
          }
        ],
        "officialLink": "https://www.moneysense.gov.sg/investments/understanding-unit-trusts/"
      },
      {
        "id": "p-cpf-topup",
        "name": "CPF Voluntary Cash Top-Ups (RSTU)",
        "category": "CPF & retirement",
        "icon": "piggy",
        "summary": "Voluntarily adding cash into your own or a loved one's CPF Special/Retirement Account under the Retirement Sum Topping-Up Scheme, to grow retirement savings faster and potentially reduce your income tax.",
        "analogy": "Like putting extra cash into a locked, government-backed retirement piggy bank that also gives you a tax rebate.",
        "minAmount": "Varies — see official page",
        "riskLevel": 1,
        "liquidity": 1,
        "complexity": 2,
        "growthVsDividend": 0,
        "returnDrivers": [
          "interest"
        ],
        "pros": [
          "CPF interest rates are generally higher than most bank savings or fixed deposit rates",
          "Cash top-ups to yourself or eligible family members can qualify for income tax relief",
          "The Government matches top-ups for lower-income seniors under the Matched Retirement Savings Scheme",
          "Boosts future CPF LIFE monthly payouts in retirement"
        ],
        "cons": [
          "Money is locked in CPF until the eligible withdrawal age — not accessible for emergencies",
          "Top-ups are irreversible once made",
          "Tax relief has an annual cap, so large top-ups don't get unlimited tax benefit",
          "Less flexible than other investments — no capital growth, purely interest-based"
        ],
        "bestFor": "Singapore Citizens/PRs confident they won't need the cash before retirement, who want a low-risk way to boost retirement income and reduce this year's tax bill.",
        "eligibility": "Singapore Citizens and Permanent Residents with a CPF account; topping up a loved one requires their CPF account details.",
        "relatedIds": [
          "m-cpfis-oa",
          "m-cpfis-sa",
          "p-ssb",
          "p-sgs-bond"
        ],
        "feeSpecs": [
          {
            "type": "yield_pct",
            "market": "SG",
            "sourceUrl": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/earning-attractive-interest",
            "hint": "Current CPF Ordinary, Special, MediSave and Retirement Account interest rates shown in the rates table",
            "adapter": "cpf-interest-rates"
          }
        ],
        "fees": [
          {
            "type": "yield_pct",
            "market": "SG",
            "value": 2.5,
            "currency": "PCT",
            "label": "CPF Ordinary Account (OA) interest rate (1 January 2027 to 31 March 2027)",
            "asOf": "2026-12-28",
            "source": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/earning-attractive-interest",
            "adapter": "cpf-interest-rates",
            "lastRunOk": true
          },
          {
            "type": "yield_pct",
            "market": "SG",
            "value": 4,
            "currency": "PCT",
            "label": "CPF Special Account (SA) interest rate (1 January 2027 to 31 March 2027)",
            "asOf": "2026-12-28",
            "source": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/earning-attractive-interest",
            "adapter": "cpf-interest-rates",
            "lastRunOk": true
          },
          {
            "type": "yield_pct",
            "market": "SG",
            "value": 4,
            "currency": "PCT",
            "label": "CPF MediSave Account (MA) interest rate (1 January 2027 to 31 March 2027)",
            "asOf": "2026-12-28",
            "source": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/earning-attractive-interest",
            "adapter": "cpf-interest-rates",
            "lastRunOk": true
          },
          {
            "type": "yield_pct",
            "market": "SG",
            "value": 4,
            "currency": "PCT",
            "label": "CPF Retirement Account (RA) interest rate (1 January 2027 to 31 March 2027)",
            "asOf": "2026-12-28",
            "source": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/earning-attractive-interest",
            "adapter": "cpf-interest-rates",
            "lastRunOk": true
          }
        ],
        "providers": [],
        "steps": [
          {
            "title": "Understand your CPF accounts",
            "detail": "OA funds housing/education/investment, SA/RA are for retirement and earn a higher interest rate, and MA is for healthcare.",
            "link": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/earning-attractive-interest"
          },
          {
            "title": "Check your top-up limits",
            "detail": "You can top up your own or a loved one's Special Account (below age 55) or Retirement Account (55 and above) up to the current limit.",
            "link": "https://www.cpf.gov.sg/member/growing-your-savings/saving-more-with-cpf/top-up-to-enjoy-higher-retirement-payouts"
          },
          {
            "title": "Log in and choose who to top up",
            "detail": "Use Singpass to log in to the CPF website or app and select 'top up my own' or 'top up a loved one's' CPF.",
            "link": "https://www.cpf.gov.sg/member/growing-your-savings/saving-more-with-cpf/top-up-to-enjoy-higher-retirement-payouts"
          },
          {
            "title": "Make a one-time or recurring top-up",
            "detail": "Choose a single transfer or set up a recurring monthly top-up.",
            "link": "https://www.cpf.gov.sg/member/growing-your-savings/saving-more-with-cpf/top-up-to-enjoy-higher-retirement-payouts"
          },
          {
            "title": "Claim your tax relief when filing taxes",
            "detail": "Cash top-ups to yourself or eligible family members qualify for tax relief up to the annual cap.",
            "link": "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-reliefs-rebates-and-deductions/tax-reliefs/central-provident-fund-(cpf)-cash-top-up-relief"
          },
          {
            "title": "Track your projected retirement payouts",
            "detail": "Use the CPF Retirement Dashboard to see how your top-ups affect future payouts.",
            "link": "https://www.cpf.gov.sg/member/growing-your-savings/saving-more-with-cpf/top-up-to-enjoy-higher-retirement-payouts"
          }
        ],
        "officialLink": "https://www.cpf.gov.sg/member/growing-your-savings/saving-more-with-cpf/top-up-to-enjoy-higher-retirement-payouts"
      },
      {
        "id": "p-endowment",
        "name": "Endowment Plans",
        "category": "Insurance-linked",
        "icon": "umbrella",
        "summary": "A savings insurance plan where you pay premiums over a fixed term in exchange for a lump-sum payout at maturity, combining a small amount of life insurance with a mostly guaranteed-plus-bonus savings component.",
        "analogy": "Like a forced-savings jar with a lock timer and a bit of insurance glued on — you can't easily open it early without losing money.",
        "minAmount": "Varies — see official page",
        "riskLevel": 2,
        "liquidity": 1,
        "complexity": 2,
        "growthVsDividend": 20,
        "returnDrivers": [
          "capital-growth",
          "dividends"
        ],
        "pros": [
          "Combines disciplined saving with a small life insurance payout",
          "Guaranteed portion gives more certainty than pure market investing",
          "Encourages long-term saving through fixed premium commitments",
          "Participating plans may pay bonuses on top of the guaranteed amount"
        ],
        "cons": [
          "Cashing out early usually returns less than what you paid in (surrender loss)",
          "Non-guaranteed bonuses are not certain and can end up lower than illustrated",
          "Returns are typically lower than investing directly in stocks or ETFs over the long run",
          "Locks up your money for years with limited flexibility",
          "Insurance and distribution charges reduce your net return versus a pure investment"
        ],
        "bestFor": "Risk-averse savers who want a guaranteed savings discipline for a specific goal, such as a child's education, and don't mind lower expected returns.",
        "eligibility": "Available to most adults through licensed insurers or financial advisers; medical underwriting may apply.",
        "relatedIds": [
          "m-insurance",
          "m-financial-adviser",
          "p-ilp",
          "p-fixed-deposit"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [],
        "steps": [
          {
            "title": "Understand what you're buying",
            "detail": "Endowment plans mix insurance and savings — read the Product Summary and Product Highlights Sheet before committing.",
            "link": "https://www.moneysense.gov.sg/understanding-endowment-insurance/"
          },
          {
            "title": "Compare guaranteed vs non-guaranteed portions",
            "detail": "Ask your adviser to show the guaranteed return separately from projected (non-guaranteed) bonuses.",
            "link": "https://www.moneysense.gov.sg/understanding-endowment-insurance/"
          },
          {
            "title": "Check the surrender value schedule",
            "detail": "See how much you'd get back if you stop paying early — it's often much less than premiums paid.",
            "link": "https://www.moneysense.gov.sg/understanding-endowment-insurance/"
          },
          {
            "title": "Speak to a licensed financial adviser or insurer",
            "detail": "Compare plans across insurers for the premium term and payout structure that fits your goal.",
            "link": "https://www.moneysense.gov.sg/understanding-endowment-insurance/"
          },
          {
            "title": "Apply and start your premium payments",
            "detail": "Complete the application with your chosen insurer, either directly or via a financial adviser.",
            "link": "https://www.moneysense.gov.sg/understanding-endowment-insurance/"
          }
        ],
        "officialLink": "https://www.moneysense.gov.sg/understanding-endowment-insurance/"
      },
      {
        "id": "p-ilp",
        "name": "Investment-Linked Policies (ILPs)",
        "category": "Insurance-linked",
        "icon": "shield",
        "summary": "A policy that bundles life insurance with an investment in sub-funds of your choice — your premiums buy fund units, some of which are sold each month to pay for insurance and other charges.",
        "analogy": "Like a two-in-one gadget that's both an umbrella and an investment account — convenient, but neither job is done as cheaply as buying them separately.",
        "minAmount": "Varies — see official page",
        "riskLevel": 4,
        "liquidity": 2,
        "complexity": 4,
        "growthVsDividend": 55,
        "returnDrivers": [
          "capital-growth",
          "dividends"
        ],
        "pros": [
          "Combines life insurance coverage with market-linked investment growth potential",
          "You can usually switch between sub-funds as your goals or risk appetite change",
          "A single monthly premium covers both protection and investing",
          "Useful for long-term goals where you specifically want insurance and investing bundled together"
        ],
        "cons": [
          "No guaranteed cash value — you can lose a significant part or all of your investment",
          "Insurance and fund charges reduce the amount actually invested, especially in early years",
          "Buying insurance and investments separately is usually cheaper overall",
          "Complex to compare across insurers due to layered charges",
          "MAS classifies ILPs as complex products requiring extra care before purchase"
        ],
        "bestFor": "Investors with a long horizon who specifically want insurance and investment bundled in one policy and understand the extra layer of charges.",
        "eligibility": "Available to most adults through licensed insurers or financial advisers; involves a needs analysis and sometimes a Customer Knowledge Assessment.",
        "relatedIds": [
          "m-insurance",
          "m-financial-adviser",
          "p-endowment",
          "p-unit-trust"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [],
        "steps": [
          {
            "title": "Understand the structure",
            "detail": "Premiums buy sub-fund units; some are sold each month to pay for insurance charges and other fees.",
            "link": "https://www.moneysense.gov.sg/understanding-investment-linked-insurance-policies/"
          },
          {
            "title": "Review the fee breakdown",
            "detail": "Ask for the Product Summary showing insurance charges, fund management fees and other deductions.",
            "link": "https://www.moneysense.gov.sg/investment-linked-policies-guide-to-fees-and-pricing/"
          },
          {
            "title": "Choose your sub-funds",
            "detail": "Pick sub-funds that match your risk appetite — equity, bond or mixed.",
            "link": "https://www.moneysense.gov.sg/understanding-investment-linked-insurance-policies/"
          },
          {
            "title": "Complete any required suitability checks",
            "detail": "Your adviser or insurer will assess your needs; complex products may require extra checks before you can proceed.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-specified-investment-products/"
          },
          {
            "title": "Apply through a licensed insurer or adviser",
            "detail": "Complete the application and start your premium payments.",
            "link": "https://www.moneysense.gov.sg/understanding-investment-linked-insurance-policies/"
          }
        ],
        "officialLink": "https://www.moneysense.gov.sg/understanding-investment-linked-insurance-policies/"
      },
      {
        "id": "p-gold-silver",
        "name": "Gold & Silver",
        "category": "Alternatives",
        "icon": "gold",
        "summary": "Buying physical gold/silver, a bank gold or silver savings account, or a gold-backed ETF as a store of value that tends to hold up when stocks and currencies wobble. It pays no income — you only gain if the price rises.",
        "analogy": "Like keeping a chunk of your wealth in a form that doesn't rely on any company or government promise — the flip side is it doesn't pay you rent or dividends while you hold it.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 4,
        "complexity": 2,
        "growthVsDividend": 100,
        "returnDrivers": [
          "capital-growth"
        ],
        "pros": [
          "Historically holds value during high inflation or market stress",
          "Gold/silver savings accounts and ETFs let you invest without storing physical metal",
          "Easy to buy and sell through major banks or on the exchange",
          "Diversifies a portfolio that is otherwise all stocks and bonds"
        ],
        "cons": [
          "Pays no dividend or interest — your only return is price appreciation",
          "Prices can still be volatile in the short term",
          "Unallocated savings accounts are not covered by SDIC deposit insurance",
          "Converting to physical bars or coins incurs an extra fee, plus storage and security to think about"
        ],
        "bestFor": "Investors who want a small portfolio hedge against inflation or market shocks, not as a primary income-generating holding.",
        "eligibility": "18 years old and above; gold/silver savings accounts require an account with the offering bank.",
        "relatedIds": [
          "m-bank-rsp",
          "b-bank-integrated",
          "p-crypto"
        ],
        "feeSpecs": [
          {
            "type": "aum_annual_pct",
            "market": "SG",
            "sourceUrl": "https://www.uob.com.sg/personal/invest/gold-and-silver.page",
            "hint": "Monthly/annual service charge % p.a. for the UOB Gold Savings Account, based on the highest gold balance recorded each month (and the equivalent Silver Savings Account charge)",
            "adapter": "uob-gold"
          },
          {
            "type": "transaction_flat",
            "market": "SG",
            "sourceUrl": "https://www.uob.com.sg/personal/invest/gold-and-silver.page",
            "hint": "Fee in S$ charged per 100g when converting a Gold Savings Account balance to a physical gold cast bar",
            "adapter": "uob-gold"
          }
        ],
        "fees": [
          {
            "type": "aum_annual_pct",
            "market": "SG",
            "value": 0.25,
            "currency": "PCT",
            "label": "UOB Gold Savings Account monthly service charge (% p.a. of highest balance each month)",
            "asOf": "2026-12-28",
            "source": "https://www.uob.com.sg/personal/invest/gold-and-silver.page",
            "adapter": "uob-gold",
            "lastRunOk": true
          },
          {
            "type": "transaction_flat",
            "market": "SG",
            "value": 100,
            "currency": "SGD",
            "label": "UOB GSA physical gold conversion fee, per 100g cast bar",
            "asOf": "2026-12-28",
            "source": "https://www.uob.com.sg/personal/invest/gold-and-silver.page",
            "adapter": "uob-gold",
            "lastRunOk": true
          }
        ],
        "providers": [],
        "steps": [
          {
            "title": "Decide your format",
            "detail": "Choose between a bank gold/silver savings account ('paper' gold), a gold ETF on SGX, or physical bars and coins.",
            "link": "https://www.uob.com.sg/personal/invest/gold-and-silver.page"
          },
          {
            "title": "Open a gold/silver savings account, if going that route",
            "detail": "Apply online or at a branch with a bank offering a Gold or Silver Savings Account.",
            "link": "https://www.uob.com.sg/personal/invest/gold-and-silver.page"
          },
          {
            "title": "Fund and buy",
            "detail": "Buy gold or silver in grams or ounces through internet banking or the bank's app.",
            "link": "https://www.uob.com.sg/personal/invest/gold-and-silver.page"
          },
          {
            "title": "Track the live price before trading",
            "detail": "Check the daily buy/sell prices before placing an order.",
            "link": "https://www.uob.com.sg/personal/invest/gold-and-silver.page"
          },
          {
            "title": "Decide if and when to convert to physical",
            "detail": "You can convert savings account balances to physical bars for a fee, subject to availability.",
            "link": "https://www.uob.com.sg/personal/invest/gold-and-silver.page"
          }
        ],
        "officialLink": "https://www.uob.com.sg/personal/invest/gold-and-silver.page"
      },
      {
        "id": "p-crypto",
        "name": "Cryptocurrency (via MAS-Licensed Exchanges)",
        "category": "Alternatives",
        "icon": "coin",
        "summary": "Buying digital tokens like Bitcoin or Ethereum through an exchange licensed by MAS under the Payment Services Act. Prices are extremely volatile and, unlike bank deposits, your holdings are not protected if the exchange fails.",
        "analogy": "Like betting on a highly speculative, fast-moving asset with no safety net — using a licensed platform reduces some risks, but it does not protect your capital.",
        "minAmount": "Varies — see official page",
        "riskLevel": 5,
        "liquidity": 4,
        "complexity": 4,
        "growthVsDividend": 100,
        "returnDrivers": [
          "capital-growth"
        ],
        "pros": [
          "Using a MAS-licensed exchange reduces, but does not eliminate, counterparty and fraud risk",
          "24/7 trading and easy access via app",
          "Potential for large gains during bull markets",
          "Wide range of tokens and growing mainstream acceptance"
        ],
        "cons": [
          "MAS explicitly warns this is high risk and unsuitable for most retail investors",
          "Your holdings are NOT protected — MAS cannot help you recover losses if a platform collapses or is hacked",
          "Extreme price volatility; you can lose your entire investment",
          "Unlicensed platforms actively target Singapore users — always check the MAS register first",
          "No dividends or interest; returns depend purely on price speculation"
        ],
        "bestFor": "Only investors who fully understand and can afford to lose the amount invested, as a small speculative slice of a diversified portfolio.",
        "eligibility": "18 years old and above; must use a platform licensed by MAS to serve Singapore retail customers.",
        "relatedIds": [
          "b-crypto-exchange",
          "p-options-cfd"
        ],
        "feeSpecs": [
          {
            "type": "per_trade_pct",
            "market": "ALL",
            "sourceUrl": "https://help.coinhako.com/portal/en/kb/articles/coinhako-fees",
            "hint": "Spot trading fee % for SGD/USD wallet trades on Coinhako, a MAS-licensed Digital Payment Token exchange",
            "adapter": "coinhako"
          }
        ],
        "fees": [
          {
            "type": "per_trade_pct",
            "market": "ALL",
            "value": 0.6,
            "currency": "PCT",
            "label": "Coinhako spot trade fee (SGD/USD, Coinhako wallet)",
            "asOf": "2026-12-28",
            "source": "https://help.coinhako.com/portal/en/kb/articles/coinhako-fees",
            "adapter": "coinhako",
            "lastRunOk": true
          }
        ],
        "providers": [],
        "steps": [
          {
            "title": "Check the platform is MAS-licensed",
            "detail": "Search the MAS Financial Institutions Directory to confirm the exchange holds a Digital Payment Token Service licence.",
            "link": "https://eservices.mas.gov.sg/fid/institution?sector=Payments&category=Major+Payment+Institution&activity=Digital+Payment+Token+Service"
          },
          {
            "title": "Read the risk warnings",
            "detail": "Understand that your crypto holdings are not protected like bank deposits, even on a licensed platform.",
            "link": "https://www.moneysense.gov.sg/risks-of-trading-payment-token-derivatives/"
          },
          {
            "title": "Sign up and complete verification",
            "detail": "Register with your NRIC/passport and complete the exchange's identity checks.",
            "link": "https://eservices.mas.gov.sg/fid/institution?sector=Payments&category=Major+Payment+Institution&activity=Digital+Payment+Token+Service"
          },
          {
            "title": "Fund your account",
            "detail": "Transfer SGD via PayNow or bank transfer, or top up with an existing token.",
            "link": "https://www.moneysense.gov.sg/risks-of-trading-payment-token-derivatives/"
          },
          {
            "title": "Only invest what you can afford to lose",
            "detail": "Treat this as a small, high-risk slice of your overall portfolio, not a core holding.",
            "link": "https://www.moneysense.gov.sg/risks-of-trading-payment-token-derivatives/"
          },
          {
            "title": "Recheck the MAS Investor Alert List before using any platform",
            "detail": "Cross-check that the platform is not flagged as unlicensed or suspicious before you trade.",
            "link": "https://eservices.mas.gov.sg/fid/institution?sector=Payments&category=Major+Payment+Institution&activity=Digital+Payment+Token+Service"
          }
        ],
        "officialLink": "https://eservices.mas.gov.sg/fid/institution?sector=Payments&category=Major+Payment+Institution&activity=Digital+Payment+Token+Service"
      },
      {
        "id": "p-options-cfd",
        "name": "Options & CFDs (Advanced, High Risk)",
        "category": "Alternatives",
        "icon": "warning",
        "summary": "Leveraged instruments that let you speculate on price moves using a fraction of the position's value, magnifying both gains and losses. These are classified as Specified Investment Products and require passing a knowledge assessment before you can trade them.",
        "analogy": "Like using a loan to bet on a race — a small win becomes a bigger win, but a small loss can become a bigger loss than you put in.",
        "minAmount": "Varies — see official page",
        "riskLevel": 5,
        "liquidity": 4,
        "complexity": 5,
        "growthVsDividend": 100,
        "returnDrivers": [
          "capital-growth"
        ],
        "pros": [
          "Leverage means you can gain a large exposure with a smaller upfront outlay",
          "Can be used to hedge existing stock positions against price falls",
          "Wide range of markets accessible — indices, forex, commodities, single stocks",
          "Flexible — can potentially profit from both rising and falling prices"
        ],
        "cons": [
          "You can lose more than your original deposit, especially with CFDs",
          "Most retail accounts trading CFDs lose money, according to industry-wide risk disclosures",
          "Requires passing a Customer Knowledge Assessment (CKA) or Customer Account Review (CAR) first",
          "Margin calls can force you to top up funds quickly or have your position closed at a loss",
          "Not suitable for beginners — no dividend or income component, pure speculation"
        ],
        "bestFor": "Experienced investors who understand leverage and margin — not first-time investors.",
        "eligibility": "18 years old and above; must pass a Customer Knowledge Assessment (unlisted SIPs) or Customer Account Review (listed SIPs) with your broker before trading.",
        "relatedIds": [
          "b-international",
          "m-diy-broker",
          "p-crypto"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [],
        "steps": [
          {
            "title": "Learn what a Specified Investment Product is",
            "detail": "Understand why options and CFDs need extra safeguards before you can trade them.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-specified-investment-products/"
          },
          {
            "title": "Understand leverage and CFD-specific risks",
            "detail": "Read how leverage magnifies both gains and losses, and how margin calls work.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-contracts-for-difference/"
          },
          {
            "title": "Complete the CKA/CAR assessment",
            "detail": "Your broker will assess your knowledge and experience before letting you open an options or CFD account.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-specified-investment-products/"
          },
          {
            "title": "Open a derivatives-enabled trading account",
            "detail": "Apply with a broker that offers options or CFD trading.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          },
          {
            "title": "Start small and understand margin requirements",
            "detail": "Know your margin call and stop-loss rules before you place your first trade.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-contracts-for-difference/"
          }
        ],
        "officialLink": "https://www.moneysense.gov.sg/investments/understanding-contracts-for-difference/"
      },
      {
        "id": "p-property",
        "name": "Physical Property vs REITs",
        "category": "Alternatives",
        "icon": "home",
        "summary": "Buying physical residential or commercial property directly gives you full control and mortgage leverage, but ties up large capital and incurs taxes and upkeep — compared with buying REITs, which gives diversified property exposure from as little as one lot with far more liquidity.",
        "analogy": "Owning physical property is like buying a whole apartment block; owning a REIT is like buying a few shares in a company that owns many apartment blocks for you.",
        "minAmount": "Varies — see official page",
        "riskLevel": 4,
        "liquidity": 1,
        "complexity": 4,
        "growthVsDividend": 55,
        "returnDrivers": [
          "capital-growth",
          "dividends"
        ],
        "pros": [
          "Direct property lets you use mortgage leverage to amplify potential gains",
          "Full control over the asset — renovate, rent out, or occupy as you wish",
          "A tangible asset that can also serve as your own home",
          "Rental income plus potential capital appreciation over the long term"
        ],
        "cons": [
          "Very high capital outlay, plus Buyer's Stamp Duty and possibly Additional Buyer's Stamp Duty",
          "Illiquid — selling a property can take months and involves large transaction costs",
          "Concentrated risk in a single asset and location",
          "REITs offer similar property exposure with far smaller capital, instant liquidity and professional management, but you give up direct control"
        ],
        "bestFor": "Those with substantial capital and a long horizon who want direct control; beginners wanting property exposure with small capital should consider S-REITs instead.",
        "eligibility": "Property purchase is subject to eligibility rules (citizenship, existing property count) and financing approval. REITs are open to any investor with a CDP/brokerage account.",
        "relatedIds": [
          "p-reit",
          "m-diy-broker"
        ],
        "feeSpecs": [
          {
            "type": "other",
            "market": "SG",
            "sourceUrl": "https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/buyer's-stamp-duty-(bsd)",
            "hint": "Buyer's Stamp Duty (BSD) marginal rate table by purchase price tier for residential and non-residential property",
            "adapter": "iras-bsd",
            "label": "Buyer's Stamp Duty (BSD)"
          }
        ],
        "fees": [
          {
            "type": "other",
            "market": "SG",
            "value": 1,
            "currency": "PCT",
            "label": "BSD (residential) on First $180,000 (On or after 15 Feb 2023)",
            "asOf": "2026-12-28",
            "source": "https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/buyer's-stamp-duty-(bsd)",
            "adapter": "iras-bsd",
            "lastRunOk": true
          },
          {
            "type": "other",
            "market": "SG",
            "value": 2,
            "currency": "PCT",
            "label": "BSD (residential) on Next $180,000 (On or after 15 Feb 2023)",
            "asOf": "2026-12-28",
            "source": "https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/buyer's-stamp-duty-(bsd)",
            "adapter": "iras-bsd",
            "lastRunOk": true
          },
          {
            "type": "other",
            "market": "SG",
            "value": 3,
            "currency": "PCT",
            "label": "BSD (residential) on Next $640,000 (On or after 15 Feb 2023)",
            "asOf": "2026-12-28",
            "source": "https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/buyer's-stamp-duty-(bsd)",
            "adapter": "iras-bsd",
            "lastRunOk": true
          },
          {
            "type": "other",
            "market": "SG",
            "value": 4,
            "currency": "PCT",
            "label": "BSD (residential) on Next $500,000 (On or after 15 Feb 2023)",
            "asOf": "2026-12-28",
            "source": "https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/buyer's-stamp-duty-(bsd)",
            "adapter": "iras-bsd",
            "lastRunOk": true
          },
          {
            "type": "other",
            "market": "SG",
            "value": 5,
            "currency": "PCT",
            "label": "BSD (residential) on Next $1,500,000 (On or after 15 Feb 2023)",
            "asOf": "2026-12-28",
            "source": "https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/buyer's-stamp-duty-(bsd)",
            "adapter": "iras-bsd",
            "lastRunOk": true
          },
          {
            "type": "other",
            "market": "SG",
            "value": 6,
            "currency": "PCT",
            "label": "BSD (residential) on Remaining amount (On or after 15 Feb 2023)",
            "asOf": "2026-12-28",
            "source": "https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/buyer's-stamp-duty-(bsd)",
            "adapter": "iras-bsd",
            "lastRunOk": true
          }
        ],
        "providers": [],
        "steps": [
          {
            "title": "Compare the two paths",
            "detail": "Decide whether you want direct control (property) or diversified, liquid exposure (REITs).",
            "link": "https://www.moneysense.gov.sg/investments/understanding-real-estate-investment-trusts-reits/"
          },
          {
            "title": "If buying property, check eligibility and budget",
            "detail": "Confirm your eligibility, loan quantum and total costs, including stamp duties.",
            "link": "https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/buyer's-stamp-duty-(bsd)"
          },
          {
            "title": "Account for Buyer's (and Additional Buyer's) Stamp Duty",
            "detail": "These taxes are due within 14 days of signing the sale and purchase agreement.",
            "link": "https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/buyer's-stamp-duty-(bsd)"
          },
          {
            "title": "If choosing REITs instead, open a CDP/brokerage account",
            "detail": "Buy REIT units on SGX just like a stock, with far less capital than direct property.",
            "link": "https://www.moneysense.gov.sg/investments/a-step-by-step-guide-to-start-trading/"
          },
          {
            "title": "Review a REIT's distribution policy and gearing before buying",
            "detail": "Understand how the REIT is funded and how much of its income it pays out.",
            "link": "https://www.moneysense.gov.sg/investments/understanding-real-estate-investment-trusts-reits/"
          }
        ],
        "officialLink": "https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/buyer's-stamp-duty-(bsd)"
      }
    ]
  },
  "methods": {
    "dataset": "methods",
    "entries": [
      {
        "id": "m-diy-broker",
        "name": "Do-It-Yourself Investing",
        "category": "Do it yourself",
        "icon": "chart",
        "summary": "Open a brokerage account yourself and buy individual stocks, ETFs or bonds directly, deciding exactly what to hold and when to trade. You do your own research and pay the broker's trading costs directly.",
        "analogy": "Like cooking your own meal instead of ordering a set menu — more control over every ingredient, but you do the work.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 4,
        "complexity": 4,
        "pros": [
          "Full control over exactly which stocks, ETFs or bonds you own",
          "Usually the lowest-cost way to invest since you're not paying for advice or portfolio management",
          "CDP-linked accounts put shares in your own name — dividends and voting rights come straight to you",
          "Widest range of products across SGX, US, HK and other markets"
        ],
        "cons": [
          "You do all the research, timing and rebalancing yourself",
          "No automatic diversification — concentration risk if you buy too few names",
          "Choosing between CDP-linked and custodian accounts can be confusing at first",
          "Easy to make emotional decisions (panic-selling, chasing hype) without a plan"
        ],
        "bestFor": "People who want to pick their own stocks/ETFs and are willing to spend time learning the basics.",
        "eligibility": "18 years or older. A Singapore bank account is needed for CDP-linked accounts; custodian brokers generally also accept foreigners with just a passport and proof of address.",
        "relatedIds": [
          "b-cdp-local",
          "b-custodian-app",
          "b-international",
          "b-bank-integrated",
          "p-sgx-stocks",
          "p-us-hk-stocks",
          "p-etf",
          "p-reit",
          "p-corp-bond"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [],
        "steps": [
          {
            "title": "Decide: CDP-linked or custodian account",
            "detail": "CDP-linked brokers register SGX shares in your own name at the Central Depository; custodian brokers (often cheaper, more app-based) hold shares in trust on your behalf. Compare both in the Brokers guide.",
            "link": "https://www.sgx.com/securities/retail-investor/apply-cdp-securities-account"
          },
          {
            "title": "Open a CDP Securities account (if going CDP-linked)",
            "detail": "Apply online via Singpass MyInfo in a few minutes, or use the paper form if you're not a Singapore Citizen or PR.",
            "link": "https://www.sgx.com/securities/retail-investor/apply-cdp-securities-account"
          },
          {
            "title": "Choose a broker",
            "detail": "Compare CDP-linked, custodian, bank-integrated and international brokers, and confirm any broker is MAS-licensed before you apply.",
            "link": "https://eservices.mas.gov.sg/fid"
          },
          {
            "title": "Verify your identity",
            "detail": "Most brokers let you apply online via Singpass MyInfo; non-residents upload a passport and proof of address instead.",
            "link": "https://www.singpass.gov.sg/main/"
          },
          {
            "title": "Fund your account",
            "detail": "Transfer money in via PayNow or bank transfer, or link a Cash Upfront/custodian wallet, depending on the broker.",
            "link": "https://www.abs.org.sg/consumer-banking/pay-now"
          },
          {
            "title": "For US shares, submit a W-8BEN form",
            "detail": "Your broker will ask you to file this US tax form (usually digitally) before you can trade US-listed stocks and ETFs.",
            "link": "https://www.irs.gov/forms-pubs/about-form-w-8-ben"
          },
          {
            "title": "Place your first trade",
            "detail": "Start small, consider limit orders while you learn, and keep a record of why you bought what you bought.",
            "link": "https://www.sgx.com/securities/retail-investor/apply-cdp-securities-account"
          }
        ],
        "officialLink": "https://www.sgx.com/securities/retail-investor/apply-cdp-securities-account"
      },
      {
        "id": "m-robo",
        "name": "Robo-Advisors",
        "category": "Hands-off",
        "icon": "robot",
        "summary": "Answer a few questions about your goals and risk appetite, and an algorithm builds and automatically rebalances a diversified portfolio of ETFs or funds for you. You just fund it regularly and let it run.",
        "analogy": "Like a set-and-forget slow cooker — you choose the recipe once, and it does the mixing for you.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 3,
        "complexity": 1,
        "pros": [
          "Instant diversification across many stocks/bonds in one portfolio",
          "Automatic rebalancing — no need to monitor markets yourself",
          "Very low minimums, and most let you start a monthly regular savings plan",
          "Good for CPF/SRS money since several platforms accept these accounts too"
        ],
        "cons": [
          "You give up choosing individual holdings",
          "Ongoing management fee applies every year, on top of the underlying fund costs",
          "Portfolios can differ a lot between providers — compare methodology, not just marketing",
          "Less control if you want to react quickly to news or tax-loss harvest yourself"
        ],
        "bestFor": "Beginners who want a diversified, professionally-rebalanced portfolio without picking stocks themselves.",
        "eligibility": "18 years or older with a Singapore bank account for funding; CPF/SRS acceptance varies by provider.",
        "relatedIds": [
          "p-etf",
          "p-unit-trust",
          "p-reit",
          "p-cpf-topup",
          "m-srs",
          "m-cpfis-oa",
          "b-fund-platform"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [
          {
            "id": "syfe",
            "name": "Syfe",
            "officialLink": "https://www.syfe.com",
            "tags": [
              "Robo-advisor",
              "SG",
              "US",
              "CPF",
              "SRS"
            ],
            "feeSpecs": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "sourceUrl": "https://www.syfe.com/pricing",
                "hint": "Annual management fee (%) tiers by portfolio balance, e.g. Blue/Black/Gold/Platinum/Diamond tiers, for Syfe's managed portfolios",
                "adapter": "syfe"
              }
            ],
            "fees": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "value": 0.65,
                "currency": "PCT",
                "tiers": [
                  {
                    "upTo": 50000,
                    "value": 0.65
                  },
                  {
                    "upTo": 250000,
                    "value": 0.55
                  },
                  {
                    "upTo": 1000000,
                    "value": 0.45
                  },
                  {
                    "upTo": 5000000,
                    "value": 0.35
                  },
                  {
                    "upTo": null,
                    "value": 0.25
                  }
                ],
                "label": "Managed Portfolios annual fee",
                "asOf": "2026-10-05",
                "source": "https://www.syfe.com/pricing",
                "adapter": "syfe",
                "lastRunOk": false
              }
            ]
          },
          {
            "id": "stashaway",
            "name": "StashAway",
            "officialLink": "https://www.stashaway.sg",
            "tags": [
              "Robo-advisor",
              "SG",
              "CPF",
              "SRS"
            ],
            "feeSpecs": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "sourceUrl": "https://www.stashaway.sg/pricing",
                "hint": "Annual management fee (%) tiered by invested amount for StashAway General Investing portfolios",
                "adapter": "stashaway"
              }
            ],
            "fees": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "value": 0.8,
                "currency": "PCT",
                "tiers": [
                  {
                    "upTo": 25000,
                    "value": 0.8
                  },
                  {
                    "upTo": 50000,
                    "value": 0.7
                  },
                  {
                    "upTo": 100000,
                    "value": 0.6
                  },
                  {
                    "upTo": 250000,
                    "value": 0.5
                  },
                  {
                    "upTo": 500000,
                    "value": 0.4
                  },
                  {
                    "upTo": 1000000,
                    "value": 0.3
                  },
                  {
                    "upTo": null,
                    "value": 0.2
                  }
                ],
                "label": "General Investing annual fee",
                "asOf": "2026-12-28",
                "source": "https://www.stashaway.sg/pricing",
                "adapter": "stashaway",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "endowus",
            "name": "Endowus",
            "officialLink": "https://endowus.com",
            "tags": [
              "Robo-advisor",
              "SG",
              "CPF",
              "SRS",
              "Fund platform"
            ],
            "feeSpecs": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "sourceUrl": "https://endowus.com/pricing",
                "hint": "Access fee (%) tiers for Cash, CPF and SRS advised portfolios",
                "adapter": "endowus"
              }
            ],
            "fees": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "value": 0.6,
                "currency": "PCT",
                "tiers": [
                  {
                    "upTo": 200000,
                    "value": 0.6
                  },
                  {
                    "upTo": 1000000,
                    "value": 0.5
                  },
                  {
                    "upTo": 5000000,
                    "value": 0.35
                  },
                  {
                    "upTo": null,
                    "value": 0.25
                  }
                ],
                "label": "Cash — Long-Term Wealth access fee (advised portfolios)",
                "note": "CPF and SRS advised portfolios are priced separately at flat rates (see page) and do not combine with Cash for tiering.",
                "asOf": "2026-12-21",
                "source": "https://endowus.com/pricing",
                "adapter": "endowus",
                "lastRunOk": false
              }
            ]
          },
          {
            "id": "dbs-digiportfolio",
            "name": "DBS digiPortfolio",
            "officialLink": "https://www.dbs.com.sg/personal/investments/other-investments/dbs-digiportfolio",
            "tags": [
              "Robo-advisor",
              "Bank",
              "SG",
              "US",
              "CPF",
              "SRS"
            ],
            "feeSpecs": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "sourceUrl": "https://www.dbs.com.sg/personal/investments/other-investments/dbs-digiportfolio",
                "hint": "Annual portfolio management fee (% p.a.) shown in Portfolio Statistics for each digiPortfolio",
                "adapter": "dbs-digiportfolio"
              }
            ],
            "fees": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "value": 0.75,
                "currency": "PCT",
                "note": "Same rate shown for all digiPortfolio strategies (Wealth Builder, Global, Asia, etc.); excludes the underlying fund houses' own management fees (see page).",
                "asOf": "2026-10-05",
                "source": "https://www.dbs.com.sg/personal/investments/other-investments/dbs-digiportfolio",
                "adapter": "dbs-digiportfolio",
                "lastRunOk": false
              }
            ]
          },
          {
            "id": "ocbc-roboinvest",
            "name": "OCBC RoboInvest",
            "officialLink": "https://www.ocbc.com/personal-banking/investments/roboinvest",
            "tags": [
              "Robo-advisor",
              "Bank",
              "SG",
              "US"
            ],
            "feeSpecs": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "sourceUrl": "https://www.ocbc.com/personal-banking/investments/roboinvest",
                "hint": "\"Fees and charges\" section — annual management fee (% of AUM) charged monthly",
                "adapter": "ocbc-roboinvest"
              }
            ],
            "fees": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "value": 0.88,
                "currency": "PCT",
                "note": "Computed and charged monthly based on the number of calendar days in the month",
                "asOf": "2026-12-28",
                "source": "https://www.ocbc.com/personal-banking/investments/roboinvest",
                "adapter": "ocbc-roboinvest",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "uobam-invest",
            "name": "UOBAM Invest",
            "officialLink": "https://www.uobam.com.sg/uobaminvest/individual/index.html",
            "tags": [
              "Robo-advisor",
              "Bank",
              "SG"
            ],
            "feeSpecs": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "sourceUrl": "https://www.uobam.com.sg/uobaminvest/digital-adviser.html",
                "hint": "\"Fees charged to Investors\" table — Annual fee (% p.a., inclusive of GST) for S$25,000 and below vs above S$25,000 tiers",
                "adapter": "uobam-invest"
              }
            ],
            "fees": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "value": 0.8,
                "currency": "PCT",
                "note": "Investment amount S$25,000 and below, inclusive of GST; drops to 0.6% p.a. above S$25,000",
                "asOf": "2026-12-21",
                "source": "https://www.uobam.com.sg/uobaminvest/digital-adviser.html",
                "adapter": "uobam-invest",
                "lastRunOk": false
              }
            ]
          },
          {
            "id": "kristal-ai",
            "name": "Kristal.AI",
            "officialLink": "https://www.kristal.ai",
            "tags": [
              "Robo-advisor",
              "SG",
              "Global",
              "CMS licence"
            ],
            "feeSpecs": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "sourceUrl": "https://www.kristal.ai",
                "hint": "Management fee (% p.a.) tiers by invested amount for Kristal.AI Automated Portfolios",
                "adapter": "kristal-ai"
              }
            ],
            "fees": []
          }
        ],
        "steps": [
          {
            "title": "Complete the risk profile questionnaire",
            "detail": "Each platform asks about your goals, horizon and comfort with losses to recommend a portfolio.",
            "link": "https://eservices.mas.gov.sg/fid"
          },
          {
            "title": "Choose a provider and portfolio",
            "detail": "Compare fee tiers and portfolio approach (indexed, thematic, income-focused) using the calculator on this site.",
            "link": "https://eservices.mas.gov.sg/fid"
          },
          {
            "title": "Verify your identity",
            "detail": "Sign up via Singpass MyInfo or upload NRIC/passport, depending on the provider.",
            "link": "https://www.singpass.gov.sg/main/"
          },
          {
            "title": "Fund your account",
            "detail": "Make a lump-sum transfer and/or set up a monthly standing instruction (GIRO or card).",
            "link": "https://www.abs.org.sg/consumer-banking/pay-now"
          },
          {
            "title": "Link CPF or SRS if offered",
            "detail": "Some providers accept CPF Ordinary Account or SRS funds — check CPFIS/SRS eligibility first.",
            "link": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/investing-your-cpf-savings"
          }
        ],
        "officialLink": "https://www.syfe.com"
      },
      {
        "id": "m-bank-rsp",
        "name": "Bank Regular Savings Plans",
        "category": "Hands-off",
        "icon": "piggy",
        "summary": "Set up a monthly standing instruction with your bank or broker to automatically buy a fixed dollar amount of chosen stocks, ETFs or unit trusts on a set date each month — classic dollar-cost averaging.",
        "analogy": "Like a gym membership that auto-deducts monthly — the discipline is built in, so you don't have to remember.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 3,
        "complexity": 1,
        "pros": [
          "Automates dollar-cost averaging, removing the temptation to time the market",
          "Low monthly minimums make it accessible to new investors",
          "No need to actively monitor prices — the plan buys on a fixed schedule",
          "Offered directly by banks you may already use, so setup is familiar"
        ],
        "cons": [
          "Limited to a curated list of counters/funds, not the full market",
          "Purchases happen on a fixed date regardless of price that day",
          "Selling or switching counters may cost more than buying",
          "Choice of instruments is narrower than a full brokerage account"
        ],
        "bestFor": "Beginners who want to start investing a fixed amount monthly without picking a moment to trade.",
        "eligibility": "Usually requires an active account or internet banking with the bank or broker running the plan; check each provider's monthly minimum on its official page.",
        "relatedIds": [
          "p-etf",
          "p-unit-trust",
          "p-sgx-stocks",
          "m-bank-unit-trust",
          "b-bank-integrated"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [
          {
            "id": "posb-invest-saver",
            "name": "POSB/DBS Invest-Saver",
            "officialLink": "https://www.posb.com.sg/personal/investments/other-investments/invest-saver",
            "tags": [
              "Bank",
              "RSP",
              "SG",
              "ETF",
              "Unit trust"
            ],
            "feeSpecs": [
              {
                "type": "sales_charge_pct",
                "market": "SG",
                "sourceUrl": "https://www.dbs.com.sg/ibanking/help/faq/exchange-traded-fund-regular-savings-plan-sales-charge.html",
                "hint": "\"Exchange Traded Fund Net sales charge (monthly) for Internet Banking transaction\" table — per-counter %, explicitly noted as applying to POSB Invest-Saver",
                "adapter": "posb-invest-saver"
              }
            ],
            "fees": [
              {
                "type": "sales_charge_pct",
                "market": "SG",
                "value": 1,
                "currency": "PCT",
                "label": "RSP sales charge (Nikko AM Singapore STI ETF)",
                "note": "Charged monthly on RSP purchases; the ABF Singapore Bond Index Fund counter is 0.50% instead",
                "asOf": "2026-12-28",
                "source": "https://www.dbs.com.sg/ibanking/help/faq/exchange-traded-fund-regular-savings-plan-sales-charge.html",
                "adapter": "posb-invest-saver",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "ocbc-bcip",
            "name": "OCBC Blue Chip Investment Plan",
            "officialLink": "https://www.ocbc.com/personal-banking/investments/blue-chip-investment-plan",
            "tags": [
              "Bank",
              "RSP",
              "SG",
              "Stocks",
              "ETF"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.ocbc.com/personal-banking/investments/blue-chip-investment-plan",
                "hint": "Transaction fee % of investment amount per monthly purchase",
                "adapter": "ocbc-bcip"
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "sourceUrl": "https://www.ocbc.com/personal-banking/investments/blue-chip-investment-plan",
                "hint": "Minimum S$ per counter (whichever is higher)",
                "adapter": "ocbc-bcip"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.3,
                "currency": "PCT",
                "label": "Transaction fee",
                "note": "Per monthly purchase, per counter — standard rate; a preferential under-30 rate also exists (see page).",
                "asOf": "2026-12-28",
                "source": "https://www.ocbc.com/personal-banking/investments/blue-chip-investment-plan",
                "adapter": "ocbc-bcip",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 5,
                "currency": "SGD",
                "label": "Minimum per counter",
                "asOf": "2026-12-28",
                "source": "https://www.ocbc.com/personal-banking/investments/blue-chip-investment-plan",
                "adapter": "ocbc-bcip",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "phillip-sbp",
            "name": "Phillip Share Builders Plan",
            "officialLink": "https://www.poems.com.sg/share-builders-plan/",
            "tags": [
              "Broker",
              "RSP",
              "SG"
            ],
            "feeSpecs": [
              {
                "type": "aum_annual_pct",
                "market": "SG",
                "sourceUrl": "https://www.poems.com.sg/pricing/",
                "hint": "SBP Monthly Handling Fee — % per annum of Total Portfolio Value, with a monthly minimum and cap, on the POEMS pricing page's RSP & SBP row",
                "adapter": "phillip-sbp"
              }
            ],
            "fees": [
              {
                "type": "aum_annual_pct",
                "market": "SG",
                "value": 0.3,
                "currency": "PCT",
                "minMonthly": 1,
                "monthlyCaps": [
                  {
                    "upTo": 40000,
                    "cap": 8.88
                  },
                  {
                    "upTo": null,
                    "cap": 5.88
                  }
                ],
                "label": "SBP monthly handling fee",
                "note": "0.3% p.a. of Total Portfolio Value, min S$1/month; capped at S$8.88/month below S$40,000 and S$5.88/month from S$40,000.",
                "asOf": "2026-12-28",
                "source": "https://www.poems.com.sg/pricing/",
                "adapter": "phillip-sbp",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "fsmone-rsp",
            "name": "FSMOne Regular Savings Plan",
            "officialLink": "https://fsm.global/sg/home",
            "tags": [
              "Fund platform",
              "RSP",
              "SG",
              "US",
              "HK"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_flat",
                "market": "ALL",
                "sourceUrl": "https://fsm.global/sg/regular-savings-plan",
                "hint": "Note under the RSP hero section confirming the ETF RSP Buy Order processing fee waiver ($0)",
                "adapter": "fsmone"
              }
            ],
            "fees": [
              {
                "type": "per_trade_flat",
                "market": "ALL",
                "value": 0,
                "currency": "SGD",
                "note": "FSM Global has waived the ETF RSP Buy Order processing fee since 2021, \"until further notice\" — a standing rate, not a time-limited promo.",
                "source": "https://fsm.global/sg/regular-savings-plan",
                "asOf": "2026-12-28",
                "adapter": "fsmone",
                "lastRunOk": true
              }
            ]
          }
        ],
        "steps": [
          {
            "title": "Open the required account",
            "detail": "You'll typically need an internet banking or brokerage account with the provider first.",
            "link": "https://www.singpass.gov.sg/main/"
          },
          {
            "title": "Pick your counters or funds",
            "detail": "Choose from the plan's approved list of stocks, ETFs or unit trusts.",
            "link": "https://eservices.mas.gov.sg/fid"
          },
          {
            "title": "Set your monthly amount",
            "detail": "Decide how much to invest each month — most plans start from a low fixed sum.",
            "link": "https://www.abs.org.sg/consumer-banking/pay-now"
          },
          {
            "title": "Set up the standing instruction / GIRO",
            "detail": "Authorise automatic monthly deduction from your bank account.",
            "link": "https://www.abs.org.sg/"
          },
          {
            "title": "Monitor and adjust periodically",
            "detail": "Review your counters yearly; you can usually add, remove or pause instructions online.",
            "link": "https://www.posb.com.sg/personal/investments/other-investments/invest-saver"
          }
        ],
        "officialLink": "https://www.posb.com.sg/personal/investments/other-investments/invest-saver"
      },
      {
        "id": "m-bank-unit-trust",
        "name": "Bank Unit Trust Investing",
        "category": "Hands-off",
        "icon": "bank",
        "summary": "Buy unit trusts (professionally managed pooled funds) as a lump sum or top-up directly through your bank's app, internet banking or a branch, using cash, SRS or CPF money.",
        "analogy": "Like buying a slice of a big fruitcake that a professional baker already assembled, instead of gathering every ingredient yourself.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 3,
        "complexity": 2,
        "pros": [
          "Access to professionally managed, diversified funds across asset classes and regions",
          "Can invest using cash, SRS or CPF Ordinary Account savings",
          "Familiar channel if you already bank with DBS/OCBC/UOB",
          "Wide fund shelf including bonds, equities and multi-asset funds"
        ],
        "cons": [
          "Sales charges and ongoing fund expense ratios reduce net returns",
          "Bank fund shelves are usually smaller than independent fund platforms",
          "Advice given at the branch may steer you toward house funds",
          "Switching between funds can itself incur a fee"
        ],
        "bestFor": "Existing bank customers who want diversified fund exposure without opening a separate brokerage account.",
        "eligibility": "Must hold a deposit account with the bank; CPF/SRS unit trust investing has its own eligibility rules.",
        "relatedIds": [
          "p-unit-trust",
          "p-cpf-topup",
          "m-cpfis-oa",
          "m-srs",
          "b-fund-platform"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [
          {
            "id": "dbs-unit-trusts",
            "name": "DBS/POSB Unit Trusts",
            "officialLink": "https://www.dbs.com.sg/personal/investments/unit-trusts/get-to-know-unit-trusts",
            "tags": [
              "Bank",
              "Unit trust",
              "CPF",
              "SRS"
            ],
            "feeSpecs": [
              {
                "type": "sales_charge_pct",
                "market": "ALL",
                "sourceUrl": "https://www.dbs.com.sg/personal/investments/unit-trusts/why-invest",
                "hint": "\"There will be an online sales charge of X% per transaction on any investment amount.\"",
                "adapter": "dbs-unit-trusts"
              }
            ],
            "fees": [
              {
                "type": "sales_charge_pct",
                "market": "ALL",
                "value": 0.82,
                "currency": "PCT",
                "note": "Online sales charge per transaction, any investment amount",
                "asOf": "2026-10-05",
                "source": "https://www.dbs.com.sg/personal/investments/unit-trusts/why-invest",
                "adapter": "dbs-unit-trusts",
                "lastRunOk": false
              }
            ]
          },
          {
            "id": "ocbc-unit-trusts",
            "name": "OCBC Unit Trusts",
            "officialLink": "https://www.ocbc.com/personal-banking/investments/unit-trusts/why-invest-with-us",
            "tags": [
              "Bank",
              "Unit trust",
              "CPF",
              "SRS"
            ],
            "feeSpecs": [
              {
                "type": "sales_charge_pct",
                "market": "ALL",
                "sourceUrl": "https://www.ocbc.com/personal-banking/investments/unit-trusts/why-invest-with-us",
                "hint": "Unit trust sales charge (%) for OCBC unit trust purchases",
                "adapter": "ocbc-unit-trusts"
              }
            ],
            "fees": [
              {
                "type": "sales_charge_pct",
                "market": "ALL",
                "value": 0.88,
                "currency": "PCT",
                "note": "Online sales charge via OCBC app / Internet Banking; branch/advised purchases usually cost more (see page)",
                "asOf": "2026-12-28",
                "source": "https://www.ocbc.com/personal-banking/investments/unit-trusts/why-invest-with-us",
                "adapter": "ocbc-unit-trusts",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "uob-unit-trusts",
            "name": "UOB Unit Trusts",
            "officialLink": "https://www.uob.com.sg/personal/invest/unit-trusts/index.page",
            "tags": [
              "Bank",
              "Unit trust",
              "CPF",
              "SRS"
            ],
            "feeSpecs": [
              {
                "type": "sales_charge_pct",
                "market": "ALL",
                "sourceUrl": "https://www.uob.com.sg/personal/invest/unit-trusts/index.page",
                "hint": "Unit trust sales charge (%) for UOB unit trust purchases",
                "adapter": "uob-unit-trusts"
              }
            ],
            "fees": []
          }
        ],
        "steps": [
          {
            "title": "Open/use your bank deposit account",
            "detail": "A deposit account with the bank is usually required before you can invest.",
            "link": "https://www.singpass.gov.sg/main/"
          },
          {
            "title": "Complete the Customer Knowledge Assessment (CKA)",
            "detail": "Banks must assess you understand unit trusts before you can transact in them.",
            "link": "https://www.mas.gov.sg/regulation"
          },
          {
            "title": "Browse and select funds",
            "detail": "Compare fund fact sheets, risk ratings and past performance on the bank's fund list.",
            "link": "https://www.dbs.com.sg/personal/investments/unit-trusts/get-to-know-unit-trusts"
          },
          {
            "title": "Choose your funding source",
            "detail": "Pay by cash, SRS or (if CPFIS-approved) CPF Ordinary Account savings.",
            "link": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/investing-your-cpf-savings"
          },
          {
            "title": "Place your order via app, internet banking or branch",
            "detail": "Confirm the fund, amount and sales charge before submitting.",
            "link": "https://www.ocbc.com/personal-banking/investments/unit-trusts/why-invest-with-us"
          }
        ],
        "officialLink": "https://www.dbs.com.sg/personal/investments/unit-trusts/get-to-know-unit-trusts"
      },
      {
        "id": "m-atm-internet-banking",
        "name": "SSB / T-bills via ATM or Internet Banking",
        "category": "Do it yourself",
        "icon": "landmark",
        "summary": "Apply for Singapore Savings Bonds, Treasury Bills or Singapore Government Securities directly through your bank's ATM, internet banking portal or app — no brokerage account needed for SSBs.",
        "analogy": "Like buying a government-backed fixed deposit at the same machine you use to check your balance.",
        "minAmount": "Varies — see official page",
        "riskLevel": 1,
        "liquidity": 3,
        "complexity": 1,
        "pros": [
          "Backed by the Singapore Government — among the lowest-risk options available",
          "No brokerage or CDP account needed to apply for Singapore Savings Bonds",
          "Familiar channel — the same ATM or internet banking you already use",
          "Simple, standardised application process every issuance cycle"
        ],
        "cons": [
          "T-bills and SGS bonds need a CDP Securities account to hold",
          "Applications have cut-off times before each auction/issuance date",
          "Cannot cash out instantly — SSBs redeem the following month, T-bills/SGS bonds only at maturity unless sold",
          "Rates are fixed at issuance, so you can't chase a mid-cycle rate change"
        ],
        "bestFor": "Conservative investors and CPF/SRS-free cash park-and-forget savers who want a government-backed, low-risk instrument.",
        "eligibility": "18 years or older with a bank account at DBS/POSB, OCBC or UOB; SGS bonds and T-bills additionally require a CDP Securities account.",
        "relatedIds": [
          "p-ssb",
          "p-tbill",
          "p-sgs-bond",
          "p-fixed-deposit",
          "p-cash-mgmt"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [
          {
            "id": "dbs",
            "name": "DBS/POSB",
            "officialLink": "https://www.dbs.com.sg",
            "tags": [
              "Bank",
              "ATM",
              "Internet banking",
              "SG"
            ],
            "feeSpecs": [
              {
                "type": "transaction_flat",
                "market": "SG",
                "sourceUrl": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy",
                "hint": "Per-application transaction fee charged by the bank for SSB/T-bill/SGS bond applications",
                "adapter": "mas-ssb-fee"
              }
            ],
            "fees": [
              {
                "type": "transaction_flat",
                "market": "SG",
                "value": 2,
                "currency": "SGD",
                "label": "Non-refundable transaction fee per SSB application (ATM or internet banking)",
                "asOf": "2026-12-28",
                "source": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy",
                "adapter": "mas-ssb-fee",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "ocbc",
            "name": "OCBC",
            "officialLink": "https://www.ocbc.com",
            "tags": [
              "Bank",
              "ATM",
              "Internet banking",
              "SG"
            ],
            "feeSpecs": [
              {
                "type": "transaction_flat",
                "market": "SG",
                "sourceUrl": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy",
                "hint": "Per-application transaction fee charged by the bank for SSB/T-bill/SGS bond applications",
                "adapter": "mas-ssb-fee"
              }
            ],
            "fees": [
              {
                "type": "transaction_flat",
                "market": "SG",
                "value": 2,
                "currency": "SGD",
                "label": "Non-refundable transaction fee per SSB application (ATM or internet banking)",
                "asOf": "2026-12-28",
                "source": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy",
                "adapter": "mas-ssb-fee",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "uob",
            "name": "UOB",
            "officialLink": "https://www.uob.com.sg",
            "tags": [
              "Bank",
              "ATM",
              "Internet banking",
              "SG"
            ],
            "feeSpecs": [
              {
                "type": "transaction_flat",
                "market": "SG",
                "sourceUrl": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy",
                "hint": "Per-application transaction fee charged by the bank for SSB/T-bill/SGS bond applications",
                "adapter": "mas-ssb-fee"
              }
            ],
            "fees": [
              {
                "type": "transaction_flat",
                "market": "SG",
                "value": 2,
                "currency": "SGD",
                "label": "Non-refundable transaction fee per SSB application (ATM or internet banking)",
                "asOf": "2026-12-28",
                "source": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy",
                "adapter": "mas-ssb-fee",
                "lastRunOk": true
              }
            ]
          }
        ],
        "steps": [
          {
            "title": "Check the issuance calendar",
            "detail": "SSBs are issued monthly; T-bills and SGS bonds follow the MAS auction calendar.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/auctions-and-issuance-calendar"
          },
          {
            "title": "For SGS bonds/T-bills, open a CDP Securities account first",
            "detail": "SSBs don't need one, but T-bills and SGS bonds are credited to your CDP account.",
            "link": "https://www.sgx.com/securities/retail-investor/apply-cdp-securities-account"
          },
          {
            "title": "Apply via ATM, internet banking or your bank's app",
            "detail": "Choose DBS/POSB, OCBC or UOB and follow the bond/bill application flow before the cut-off time.",
            "link": "https://www.mas.gov.sg/bonds-and-bills/investing-in-singapore-savings-bonds/how-to-buy"
          },
          {
            "title": "Pay for your application",
            "detail": "Funds are deducted from your linked bank account; unsuccessful/excess bids are refunded after allotment.",
            "link": "https://www.mas.gov.sg/bonds-and-bills"
          },
          {
            "title": "Track your holdings",
            "detail": "View your SSB holdings on the MAS SSB portal, or your T-bills/SGS bonds via your CDP account.",
            "link": "https://eservices.mas.gov.sg/ssb/"
          }
        ],
        "officialLink": "https://www.mas.gov.sg/bonds-and-bills"
      },
      {
        "id": "m-srs",
        "name": "Supplementary Retirement Scheme (SRS)",
        "category": "Tax & retirement accounts",
        "icon": "umbrella",
        "summary": "A voluntary account that gives you dollar-for-dollar income tax relief on what you contribute (up to a yearly cap), while the funds can be invested in stocks, ETFs, unit trusts, SSBs and more.",
        "analogy": "Like a tax-advantaged wallet — money you put in shields part of your income from tax, and it can still be invested to grow.",
        "minAmount": "Varies — see official page",
        "riskLevel": 2,
        "liquidity": 2,
        "complexity": 2,
        "pros": [
          "Dollar-for-dollar income tax relief on contributions up to the annual cap (differs for Citizens/PRs vs foreigners — see IRAS/MOF for the exact figure)",
          "SRS funds can be invested across a wide range of products, not just left as cash",
          "Withdrawals at the statutory retirement age get a meaningful tax concession compared to withdrawing early (see IRAS for exact terms)",
          "One SRS account can be opened with any of the three local banks"
        ],
        "cons": [
          "Early withdrawal before the statutory retirement age is taxed in full and attracts an extra penalty (see IRAS for exact terms)",
          "You can only hold one SRS account at a time",
          "Uninvested SRS cash earns a very low interest rate",
          "Contribution cap and withdrawal rules can change — always check the official page"
        ],
        "bestFor": "Higher-income earners who want to lower their tax bill this year while building a separate, investable retirement pot.",
        "eligibility": "18 years or older with taxable income in Singapore; the annual contribution cap and tax relief are set by IRAS/MOF.",
        "relatedIds": [
          "p-cpf-topup",
          "p-unit-trust",
          "p-etf",
          "p-ssb",
          "m-cpfis-oa",
          "m-bank-unit-trust",
          "m-robo"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [
          {
            "id": "dbs",
            "name": "DBS/POSB (SRS operator)",
            "officialLink": "https://www.dbs.com.sg/i-bank/investments/srs-and-cpf/supplementary-retirement-scheme",
            "tags": [
              "Bank",
              "SRS operator",
              "SG"
            ],
            "feeSpecs": [],
            "fees": []
          },
          {
            "id": "ocbc",
            "name": "OCBC (SRS operator)",
            "officialLink": "https://www.ocbc.com/personal-banking/investments/supplementary-retirement-scheme-account",
            "tags": [
              "Bank",
              "SRS operator",
              "SG"
            ],
            "feeSpecs": [],
            "fees": []
          },
          {
            "id": "uob",
            "name": "UOB (SRS operator)",
            "officialLink": "https://www.uob.com.sg/personal/invest/srs-account.page",
            "tags": [
              "Bank",
              "SRS operator",
              "SG"
            ],
            "feeSpecs": [],
            "fees": []
          }
        ],
        "steps": [
          {
            "title": "Understand the tax relief",
            "detail": "Read IRAS's official explanation of how SRS contributions reduce your assessable income.",
            "link": "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/special-tax-schemes/srs-contributions"
          },
          {
            "title": "Check the annual contribution cap",
            "detail": "The cap differs for Singapore Citizens/PRs and foreigners and is set by the Ministry of Finance.",
            "link": "https://www.mof.gov.sg/news-resources/supplementary-retirement-scheme/"
          },
          {
            "title": "Open an SRS account with one bank",
            "detail": "Choose DBS/POSB, OCBC or UOB — you can only hold one SRS account at a time.",
            "link": "https://www.uob.com.sg/personal/invest/srs-account.page"
          },
          {
            "title": "Contribute before 31 December",
            "detail": "Transfer cash into the account via internet banking, the bank's app, cheque or at a branch, up to the annual cap.",
            "link": "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/special-tax-schemes/srs-contributions"
          },
          {
            "title": "Invest the SRS funds",
            "detail": "Use SRS money to buy stocks, ETFs, unit trusts, SSBs and more through your broker or the bank's platform.",
            "link": "https://www.dbs.com.sg/i-bank/investments/srs-and-cpf/supplementary-retirement-scheme"
          }
        ],
        "officialLink": "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/special-tax-schemes/srs-contributions"
      },
      {
        "id": "m-cpfis-oa",
        "name": "CPF Investment Scheme — Ordinary Account (CPFIS-OA)",
        "category": "Tax & retirement accounts",
        "icon": "shield",
        "summary": "Invest part of your CPF Ordinary Account savings — above a set amount that must stay untouched — in CPFIS-approved stocks, ETFs, unit trusts, bonds and more, aiming to beat the OA interest rate.",
        "analogy": "Like taking a portion of a low-interest savings jar and putting it to work in approved investments, while keeping a safety cushion behind.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 2,
        "complexity": 4,
        "pros": [
          "Potential to earn more than the OA's guaranteed interest rate over the long run",
          "Wide range of CPFIS-approved products — stocks, ETFs, unit trusts, bonds, gold",
          "No extra cash needed — uses CPF savings you already have",
          "Can be combined with cash/SRS investing for a fuller picture in the Compare tool"
        ],
        "cons": [
          "You must set aside a minimum amount in your OA before investing the rest (see official CPF page for the exact figure)",
          "Investment returns must beat the OA interest rate after fees to be worthwhile — many CPFIS investors underperform",
          "Caps apply on how much of your investible savings can go into stocks vs gold (see official CPF page for exact limits)",
          "Requires completing the CPFIS Self-Awareness Questionnaire and comes with sales charges/brokerage on top"
        ],
        "bestFor": "CPF members confident they can beat the OA interest rate after fees, over a long investment horizon.",
        "eligibility": "18 years or older, not an undischarged bankrupt, OA savings above the required set-aside amount, and completion of the CPFIS Self-Awareness Questionnaire.",
        "relatedIds": [
          "p-unit-trust",
          "p-etf",
          "p-sgx-stocks",
          "p-gold-silver",
          "m-cpfis-sa",
          "b-cdp-local",
          "m-bank-unit-trust"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [],
        "steps": [
          {
            "title": "Check your OA balance and set-aside amount",
            "detail": "You can only invest OA savings above the amount CPF requires you to keep aside.",
            "link": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/investing-your-cpf-savings"
          },
          {
            "title": "Complete the CPFIS Self-Awareness Questionnaire",
            "detail": "A one-time online quiz confirming you understand CPFIS risks before you can invest.",
            "link": "https://www.cpf.gov.sg/member/infohub/educational-resources/cpf-investment-scheme-what-you-need-to-know-about-cpfis"
          },
          {
            "title": "Open a CPF Investment Account",
            "detail": "Apply through one of the CPFIS agent banks (DBS/POSB, OCBC or UOB) linked to your CPF account.",
            "link": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/investing-your-cpf-savings"
          },
          {
            "title": "Choose CPFIS-approved products",
            "detail": "Only products on the official CPFIS-included list qualify — check before you buy.",
            "link": "https://www.cpf.gov.sg/member/infohub/educational-resources/cpf-investment-scheme-what-you-need-to-know-about-cpfis"
          },
          {
            "title": "Place your order via your agent bank or broker",
            "detail": "Instructions typically go through the bank that holds your CPF Investment Account.",
            "link": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/investing-your-cpf-savings"
          }
        ],
        "officialLink": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/investing-your-cpf-savings"
      },
      {
        "id": "m-cpfis-sa",
        "name": "CPF Investment Scheme — Special Account (CPFIS-SA)",
        "category": "Tax & retirement accounts",
        "icon": "shield",
        "summary": "Invest part of your CPF Special Account savings — above a set amount that must stay untouched — in a narrower list of lower-risk, CPFIS-SA-approved products. Only available to members below age 55.",
        "analogy": "Like the more cautious sibling of CPFIS-OA — a smaller, safer menu of investments for money meant for retirement.",
        "minAmount": "Varies — see official page",
        "riskLevel": 2,
        "liquidity": 1,
        "complexity": 4,
        "pros": [
          "Access to a curated, lower-risk list of CPFIS-SA-approved investments",
          "Potential to earn more than the SA's guaranteed interest rate over the long run",
          "No extra cash needed — uses CPF savings you already have",
          "Can sit alongside CPFIS-OA and cash/SRS investing for a full retirement plan"
        ],
        "cons": [
          "Only available to CPF members below age 55 — the Special Account closes at 55 and folds into the Retirement Account (see official CPF page)",
          "You must set aside a minimum amount in your SA before investing the rest (see official CPF page for the exact figure)",
          "SA's own interest rate is relatively high, so the bar to beat it after fees is higher than for OA",
          "Narrower product list than CPFIS-OA — mainly unit trusts and select bonds"
        ],
        "bestFor": "CPF members under 55 with SA savings well above the set-aside amount, who are confident of beating the SA interest rate after fees.",
        "eligibility": "Below age 55, not an undischarged bankrupt, SA savings above the required set-aside amount, and completion of the CPFIS Self-Awareness Questionnaire.",
        "relatedIds": [
          "p-unit-trust",
          "p-corp-bond",
          "m-cpfis-oa",
          "m-bank-unit-trust"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [],
        "steps": [
          {
            "title": "Check your SA balance, set-aside amount and age",
            "detail": "CPFIS-SA is only open to members below 55 with SA savings above the required set-aside amount.",
            "link": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/investing-your-cpf-savings"
          },
          {
            "title": "Complete the CPFIS Self-Awareness Questionnaire",
            "detail": "The same one-time questionnaire required for CPFIS-OA also covers CPFIS-SA eligibility.",
            "link": "https://www.cpf.gov.sg/member/infohub/educational-resources/cpf-investment-scheme-what-you-need-to-know-about-cpfis"
          },
          {
            "title": "Use your existing CPF Investment Account",
            "detail": "The same CPFIS agent-bank account used for CPFIS-OA can be used for SA investments.",
            "link": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/investing-your-cpf-savings"
          },
          {
            "title": "Choose CPFIS-SA-approved products",
            "detail": "Only the narrower CPFIS-SA-included list qualifies — check before you buy.",
            "link": "https://www.cpf.gov.sg/member/infohub/educational-resources/cpf-investment-scheme-what-you-need-to-know-about-cpfis"
          },
          {
            "title": "Place your order via your agent bank",
            "detail": "Instructions go through the bank that holds your CPF Investment Account.",
            "link": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/investing-your-cpf-savings"
          }
        ],
        "officialLink": "https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/investing-your-cpf-savings"
      },
      {
        "id": "m-insurance",
        "name": "Insurance-Linked Investing (ILPs & Endowments)",
        "category": "Through an adviser",
        "icon": "umbrella",
        "summary": "Insurance policies that bundle protection with investment — Investment-Linked Plans (ILPs) invest your premiums in sub-funds, while endowments pay a target sum after a fixed term. Bought through an insurer or adviser.",
        "analogy": "Like a phone plan bundle — you're paying for protection and investment together, so it's harder to see each cost separately.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 1,
        "complexity": 4,
        "pros": [
          "Combines insurance protection with an investment component in one policy",
          "Endowments offer a defined savings target for goals like education or retirement",
          "Premiums are often structured to build a savings discipline automatically",
          "Some ILPs let you switch between sub-funds as your risk appetite changes"
        ],
        "cons": [
          "Bundling insurance and investment usually costs more than buying each separately",
          "Early surrender often means getting back less than what you paid in",
          "ILP investment returns are not guaranteed despite the insurance wrapper",
          "Fee structures (insurance charges, fund charges, distribution costs) can be hard to compare across policies"
        ],
        "bestFor": "People who specifically want insurance protection bundled with a savings/investment target, understanding the extra cost.",
        "eligibility": "Varies by insurer and policy; medical underwriting may apply for the insurance component.",
        "relatedIds": [
          "p-endowment",
          "p-ilp",
          "p-unit-trust",
          "m-financial-adviser"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [],
        "steps": [
          {
            "title": "Clarify your goal",
            "detail": "Decide whether you primarily need protection, savings, or both — this affects which policy type fits.",
            "link": "https://www.moneysense.gov.sg/"
          },
          {
            "title": "Check the adviser/insurer is licensed",
            "detail": "Confirm the person or firm selling you the policy is MAS-licensed or an appointed representative.",
            "link": "https://eservices.mas.gov.sg/fid"
          },
          {
            "title": "Request a Benefit Illustration",
            "detail": "MAS requires insurers to show projected returns at standard rates so you can compare policies fairly.",
            "link": "https://www.mas.gov.sg/regulation"
          },
          {
            "title": "Use the free-look period",
            "detail": "Most policies give you a set number of days after issuance to cancel for a full refund if you change your mind.",
            "link": "https://www.moneysense.gov.sg/"
          },
          {
            "title": "Apply and complete underwriting",
            "detail": "Submit the application with your adviser or insurer and complete any required health declarations.",
            "link": "https://www.moneysense.gov.sg/"
          }
        ],
        "officialLink": "https://www.moneysense.gov.sg/"
      },
      {
        "id": "m-financial-adviser",
        "name": "Licensed Financial Adviser",
        "category": "Through an adviser",
        "icon": "handshake",
        "summary": "Work with a MAS-licensed financial adviser or representative who assesses your full financial picture and recommends specific products, for a fee and/or commission.",
        "analogy": "Like hiring a personal trainer instead of following a workout app — more tailored guidance, at a higher cost.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 3,
        "complexity": 2,
        "pros": [
          "Personalised advice that considers your full financial situation, not just investments",
          "Can help with complex needs — estate planning, insurance gaps, retirement projections",
          "A human to talk to during volatile markets, which can prevent panic decisions",
          "Some advisers charge a flat fee instead of commission, aligning incentives more closely"
        ],
        "cons": [
          "Commission-based advisers may be incentivised to recommend higher-fee products",
          "Advisory and platform fees add up over time compared to DIY investing",
          "Quality varies widely between advisers — always check their licence and track record",
          "You still need to understand what you're buying — advice doesn't replace your own diligence"
        ],
        "bestFor": "People with complex finances, or who want a professional relationship to guide major financial decisions.",
        "eligibility": "No special eligibility; check that the adviser or representative is licensed with MAS before engaging.",
        "relatedIds": [
          "p-unit-trust",
          "p-endowment",
          "p-ilp",
          "m-insurance",
          "m-fund-platform"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [],
        "steps": [
          {
            "title": "Check the adviser is MAS-licensed",
            "detail": "Search the MAS Financial Institutions Directory to confirm the firm and representative are properly licensed.",
            "link": "https://eservices.mas.gov.sg/fid"
          },
          {
            "title": "Ask how they are paid",
            "detail": "Understand whether they earn commission, a flat fee, or both, and how that could affect recommendations.",
            "link": "https://www.moneysense.gov.sg/"
          },
          {
            "title": "Share your full financial picture",
            "detail": "Provide income, expenses, existing policies and goals so the advice is properly tailored.",
            "link": "https://www.moneysense.gov.sg/"
          },
          {
            "title": "Review the recommendations independently",
            "detail": "Compare suggested products against fees and alternatives before committing.",
            "link": "https://eservices.mas.gov.sg/fid"
          },
          {
            "title": "Sign up through the adviser's licensed firm",
            "detail": "Applications for any product go through the firm's own compliant onboarding process.",
            "link": "https://eservices.mas.gov.sg/fid"
          }
        ],
        "officialLink": "https://eservices.mas.gov.sg/fid"
      },
      {
        "id": "m-fund-platform",
        "name": "Independent Fund Platforms",
        "category": "Do it yourself",
        "icon": "basket",
        "summary": "Buy unit trusts, ETFs and sometimes stocks directly from an independent platform (not a bank) with a wide fund shelf, often at lower sales charges than buying through a bank branch.",
        "analogy": "Like shopping at a big supermarket with every brand on the shelf, instead of the one brand your usual corner store carries.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 3,
        "complexity": 2,
        "pros": [
          "Much wider fund shelf than a single bank, across many fund houses",
          "Often lower or zero sales charges compared to buying the same fund via a bank branch",
          "Can consolidate cash, SRS and sometimes CPF investments in one account",
          "Research tools and fund fact sheets to compare options side by side"
        ],
        "cons": [
          "Platform fees still apply, even where sales charges are waived",
          "Overwhelming choice for a first-time investor without a plan",
          "Customer support is typically online/phone-based rather than in-branch",
          "Some products require extra risk acknowledgements before you can buy them"
        ],
        "bestFor": "Investors who want to shop across fund houses and often pay less than going through a bank branch.",
        "eligibility": "18 years or older; account opening via Singpass MyInfo or manual verification.",
        "relatedIds": [
          "p-unit-trust",
          "p-etf",
          "p-cpf-topup",
          "m-bank-unit-trust",
          "m-robo",
          "b-fund-platform"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [
          {
            "id": "fsmone",
            "name": "FSMOne (FSM Global)",
            "officialLink": "https://fsm.global/sg/home",
            "tags": [
              "Fund platform",
              "SG",
              "US",
              "HK",
              "CPF",
              "SRS"
            ],
            "feeSpecs": [
              {
                "type": "sales_charge_pct",
                "market": "ALL",
                "sourceUrl": "https://fsm.global/sg/pricing-structure",
                "hint": "Permanent sales charge % (headline: \"permanent 0% sales charge\")",
                "adapter": "fsmone"
              },
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "sourceUrl": "https://fsm.global/sg/pricing-structure",
                "hint": "Funds tab: \"All other funds\" quarterly platform fee % (annualise x4) — non-Diamond-tier, non-CPF rate",
                "adapter": "fsmone"
              }
            ],
            "fees": [
              {
                "type": "sales_charge_pct",
                "market": "ALL",
                "value": 0,
                "currency": "PCT",
                "note": "Permanent 0% sales charge on funds.",
                "asOf": "2026-12-28",
                "source": "https://fsm.global/sg/pricing-structure",
                "adapter": "fsmone",
                "lastRunOk": true
              },
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "value": 0.35,
                "currency": "PCT",
                "label": "Platform fee (annualised)",
                "note": "Standard (non-Diamond-tier) rate for Cash/SRS holdings; CPF investments and Diamond-tier clients are priced separately (see page). Fixed Income Funds are charged 0.05%/quarter (0.2%/year annualised) instead. Annualised from the published 0.0875%-per-quarter rate.",
                "asOf": "2026-12-28",
                "source": "https://fsm.global/sg/pricing-structure",
                "adapter": "fsmone",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "endowus-fund-smart",
            "name": "Endowus Fund Smart",
            "officialLink": "https://endowus.com",
            "tags": [
              "Fund platform",
              "SG",
              "CPF",
              "SRS"
            ],
            "feeSpecs": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "sourceUrl": "https://endowus.com/pricing",
                "hint": "Access fee (%) tiers for self-directed Fund Smart (single fund, Cash), as distinct from advised portfolios",
                "adapter": "endowus"
              }
            ],
            "fees": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "value": 0.3,
                "currency": "PCT",
                "tiers": [
                  {
                    "upTo": 5000000,
                    "value": 0.3
                  },
                  {
                    "upTo": null,
                    "value": 0.25
                  }
                ],
                "label": "Fund Smart (self-directed, single fund) access fee — Cash",
                "note": "CPF/SRS Fund Smart single-fund access fee is a flat rate (see page) and does not use this tiering.",
                "asOf": "2026-12-21",
                "source": "https://endowus.com/pricing",
                "adapter": "endowus",
                "lastRunOk": false
              }
            ]
          },
          {
            "id": "dollardex",
            "name": "dollarDEX (GROW with Singlife)",
            "officialLink": "https://singlife.com/en/dollardex",
            "tags": [
              "Fund platform",
              "SG"
            ],
            "feeSpecs": [
              {
                "type": "platform_flat_annual",
                "market": "ALL",
                "sourceUrl": "https://singlife.com/en/dollardex",
                "hint": "Platform fee (if any) and sales charge for dollarDEX unit trust purchases",
                "adapter": "dollardex"
              }
            ],
            "fees": [
              {
                "type": "platform_flat_annual",
                "market": "ALL",
                "value": 0,
                "currency": "SGD",
                "note": "dollarDEX advertises zero platform fees across Cash/CPF/SRS investing. Fund-level sales charges are set per fund and not published as a single site-wide rate.",
                "asOf": "2026-12-07",
                "source": "https://singlife.com/en/dollardex",
                "adapter": "dollardex",
                "lastRunOk": false
              }
            ]
          },
          {
            "id": "poems-funds",
            "name": "POEMS Funds (Phillip)",
            "officialLink": "https://www.poems.com.sg",
            "tags": [
              "Fund platform",
              "Broker",
              "SG"
            ],
            "feeSpecs": [
              {
                "type": "sales_charge_pct",
                "market": "ALL",
                "sourceUrl": "https://www.poems.com.sg/pricing/",
                "hint": "Unit trust sales charge (%) for funds bought through POEMS",
                "adapter": "poems"
              }
            ],
            "fees": [
              {
                "type": "sales_charge_pct",
                "market": "ALL",
                "value": 0,
                "currency": "PCT",
                "note": "Unit trusts bought via Cash Plus account",
                "asOf": "2026-12-28",
                "source": "https://www.poems.com.sg/pricing/",
                "adapter": "poems",
                "lastRunOk": true
              }
            ]
          }
        ],
        "steps": [
          {
            "title": "Open an account online",
            "detail": "Sign up via Singpass MyInfo or upload identification documents.",
            "link": "https://www.singpass.gov.sg/main/"
          },
          {
            "title": "Complete the Customer Knowledge Assessment",
            "detail": "Required before you can transact in unit trusts and other complex products.",
            "link": "https://www.mas.gov.sg/regulation"
          },
          {
            "title": "Fund your account",
            "detail": "Transfer cash, or link SRS/CPF if the platform supports it.",
            "link": "https://www.abs.org.sg/consumer-banking/pay-now"
          },
          {
            "title": "Research and select funds",
            "detail": "Compare fund fact sheets, expense ratios and past performance across fund houses.",
            "link": "https://fsm.global/sg/home"
          },
          {
            "title": "Place your order",
            "detail": "Buy as a lump sum or set up a regular savings plan.",
            "link": "https://fsm.global/sg/home"
          }
        ],
        "officialLink": "https://fsm.global/sg/home"
      },
      {
        "id": "m-employee-shares",
        "name": "Employee Share Schemes",
        "category": "Through a bank",
        "icon": "briefcase",
        "summary": "Some employers let staff buy company shares at a discount (ESPP) or grant shares/options as part of compensation (ESOP/RSU). Shares are usually held via a plan administrator chosen by your employer.",
        "analogy": "Like getting a staff discount, but the 'purchase' is shares in the company you work for.",
        "minAmount": "Varies — see official page",
        "riskLevel": 4,
        "liquidity": 2,
        "complexity": 3,
        "pros": [
          "Discounted purchase price (for ESPPs) creates an immediate paper gain if the share price holds",
          "Aligns your financial interest with your employer's performance",
          "Often deducted automatically from payroll, building a saving habit",
          "No brokerage account needed to participate — the employer's plan handles this"
        ],
        "cons": [
          "Concentration risk — your income and a chunk of your investments depend on the same company",
          "Vesting schedules and blackout periods restrict when you can sell",
          "Tax treatment of gains/options can be complex — check IRAS guidance",
          "Illiquid until shares vest and any company-imposed holding period ends"
        ],
        "bestFor": "Employees at companies offering share plans, as a supplement to — not a replacement for — a diversified portfolio.",
        "eligibility": "Set by your employer; typically requires a minimum tenure before you can participate or before shares vest.",
        "relatedIds": [
          "p-sgx-stocks",
          "p-us-hk-stocks",
          "b-custodian-app"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [],
        "steps": [
          {
            "title": "Read your plan documents",
            "detail": "Understand the vesting schedule, discount (if any), and any holding period before you can sell.",
            "link": "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/what-is-taxable-what-is-not/employment-income/gains-from-the-exercise-of-stock-options"
          },
          {
            "title": "Check the tax treatment",
            "detail": "Gains from ESOPs/ESPPs are generally taxable — IRAS explains how and when.",
            "link": "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/what-is-taxable-what-is-not/employment-income/gains-from-the-exercise-of-stock-options"
          },
          {
            "title": "Enrol during the offering window",
            "detail": "ESPPs typically have fixed enrolment periods set by your employer's plan administrator.",
            "link": "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/what-is-taxable-what-is-not/employment-income/gains-from-the-exercise-of-stock-options"
          },
          {
            "title": "Track vesting and any blackout periods",
            "detail": "You usually can't sell freely — check your plan administrator's portal for open trading windows.",
            "link": "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/what-is-taxable-what-is-not/employment-income/gains-from-the-exercise-of-stock-options"
          },
          {
            "title": "Decide whether to diversify after vesting",
            "detail": "Consider gradually selling vested shares into a broker account to avoid over-concentration.",
            "link": "https://www.sgx.com/securities/retail-investor/apply-cdp-securities-account"
          }
        ],
        "officialLink": "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/what-is-taxable-what-is-not/employment-income/gains-from-the-exercise-of-stock-options"
      }
    ]
  },
  "brokers": {
    "dataset": "brokers",
    "entries": [
      {
        "id": "b-cdp-local",
        "name": "CDP-Linked Local Brokers",
        "category": "Local",
        "icon": "landmark",
        "summary": "Traditional Singapore brokerages that settle SGX trades straight into your own name at the Central Depository (CDP), so you hold shares directly rather than through the broker.",
        "analogy": "Like registering a car in your own name at the land transport authority, instead of leasing it under the dealer's name.",
        "minAmount": "Varies — see official page",
        "riskLevel": 2,
        "liquidity": 4,
        "complexity": 3,
        "pros": [
          "Shares are registered in your own name at CDP — dividends and voting rights (e.g. AGM invites) come directly to you",
          "Long-established players regulated by MAS, with decades of track record",
          "Access to IPOs, rights issues and corporate actions handled directly via CDP",
          "Full range of order types and, for many, access to remisier/full-service support"
        ],
        "cons": [
          "Commissions for cash accounts are typically higher than app-based custodian brokers",
          "Opening a CDP account is an extra step compared to custodian brokers",
          "Platforms can feel dated compared to newer mobile-first apps",
          "Custody/settlement fees may apply if you trade infrequently"
        ],
        "bestFor": "Investors who want SGX shares registered in their own name and don't mind a slightly higher cost for that.",
        "eligibility": "18 years or older with a CDP Securities account; a Singapore bank account is generally required for CDP's direct crediting service.",
        "relatedIds": [
          "m-diy-broker",
          "p-sgx-stocks",
          "p-reit",
          "p-corp-bond",
          "b-full-service",
          "b-bank-integrated"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [
          {
            "id": "poems",
            "name": "POEMS (Phillip Securities)",
            "officialLink": "https://www.poems.com.sg",
            "tags": [
              "CDP-linked",
              "SG",
              "US",
              "HK",
              "Custodian option"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.poems.com.sg/pricing/",
                "hint": "Online SGX share/ETF commission rate (%) and minimum commission, by account tier",
                "adapter": "poems"
              },
              {
                "type": "per_trade_pct",
                "market": "US",
                "sourceUrl": "https://www.poems.com.sg/pricing/",
                "hint": "Online US share commission rate for POEMS",
                "adapter": "poems"
              },
              {
                "type": "per_trade_pct",
                "market": "HK",
                "sourceUrl": "https://www.poems.com.sg/pricing/",
                "hint": "Online HK share commission rate (%) and minimum commission in HKD",
                "adapter": "poems"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.08,
                "currency": "PCT",
                "note": "Cash Plus account, Starter tier (TAV S$0–29,999), no minimum commission",
                "asOf": "2026-12-28",
                "source": "https://www.poems.com.sg/pricing/",
                "adapter": "poems",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 0,
                "currency": "SGD",
                "note": "No minimum commission on Cash Plus Starter tier",
                "asOf": "2026-12-28",
                "source": "https://www.poems.com.sg/pricing/",
                "adapter": "poems",
                "lastRunOk": true
              },
              {
                "type": "per_trade_pct",
                "market": "US",
                "value": 0,
                "currency": "PCT",
                "label": "Zero-commission US trading",
                "note": "Cash Plus account, Starter tier",
                "asOf": "2026-12-28",
                "source": "https://www.poems.com.sg/pricing/",
                "adapter": "poems",
                "lastRunOk": true
              },
              {
                "type": "per_trade_pct",
                "market": "HK",
                "value": 0.08,
                "currency": "PCT",
                "note": "Cash Plus account, Starter tier",
                "asOf": "2026-12-28",
                "source": "https://www.poems.com.sg/pricing/",
                "adapter": "poems",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "HK",
                "value": 30,
                "currency": "HKD",
                "note": "Cash Plus account, Starter tier",
                "asOf": "2026-12-28",
                "source": "https://www.poems.com.sg/pricing/",
                "adapter": "poems",
                "lastRunOk": true
              }
            ],
            "steps": [
              {
                "title": "Apply online via Singpass MyInfo",
                "detail": "Open a Cash Plus or Cash Management account directly on the POEMS website.",
                "link": "https://www.poems.com.sg"
              },
              {
                "title": "Link or open a CDP account",
                "detail": "Choose CDP-linked if you want SGX shares in your own name.",
                "link": "https://www.sgx.com/securities/retail-investor/apply-cdp-securities-account"
              },
              {
                "title": "Fund your account",
                "detail": "Transfer funds via PayNow or FAST before you start trading.",
                "link": "https://www.poems.com.sg"
              }
            ]
          },
          {
            "id": "dbs-vickers",
            "name": "DBS Vickers",
            "officialLink": "https://www.dbsvickers.com",
            "tags": [
              "CDP-linked",
              "Bank-integrated",
              "SG",
              "US",
              "HK"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.dbsvickers.com/vickers/pricing/individualaccount-fullpricing",
                "hint": "SGX online commission rate (%) and minimum, Individual Trading Account fee schedule",
                "adapter": "dbs-vickers"
              },
              {
                "type": "per_trade_pct",
                "market": "US",
                "sourceUrl": "https://www.dbsvickers.com/vickers/pricing/individualaccount-fullpricing",
                "hint": "US market online commission rate for DBS Vickers",
                "adapter": "dbs-vickers"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.18,
                "currency": "PCT",
                "note": "Online Cash account, flat rate (not Cash Upfront)",
                "asOf": "2026-12-28",
                "source": "https://www.dbsvickers.com/vickers/pricing/individualaccount-fullpricing",
                "adapter": "dbs-vickers",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 27.25,
                "currency": "SGD",
                "note": "Online Cash account minimum commission, incl. GST",
                "asOf": "2026-12-28",
                "source": "https://www.dbsvickers.com/vickers/pricing/individualaccount-fullpricing",
                "adapter": "dbs-vickers",
                "lastRunOk": true
              },
              {
                "type": "per_trade_pct",
                "market": "US",
                "value": 0.18,
                "currency": "PCT",
                "note": "Online Cash account, flat rate (not Cash Upfront)",
                "asOf": "2026-12-28",
                "source": "https://www.dbsvickers.com/vickers/pricing/individualaccount-fullpricing",
                "adapter": "dbs-vickers",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "US",
                "value": 16.35,
                "currency": "USD",
                "note": "Online Cash account minimum commission, incl. GST",
                "asOf": "2026-12-28",
                "source": "https://www.dbsvickers.com/vickers/pricing/individualaccount-fullpricing",
                "adapter": "dbs-vickers",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "ocbc-securities",
            "name": "OCBC Securities",
            "officialLink": "https://www.iocbc.com",
            "tags": [
              "CDP-linked",
              "Bank-integrated",
              "SG",
              "US",
              "HK"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.ocbc.com/personal-banking/investments/fees-and-charges.page",
                "hint": "\"Online commission rates and fees\" table — SGX commission % and minimum",
                "adapter": "ocbc-securities"
              },
              {
                "type": "per_trade_pct",
                "market": "US",
                "sourceUrl": "https://www.ocbc.com/personal-banking/investments/fees-and-charges.page",
                "hint": "US market online commission % and minimum in USD",
                "adapter": "ocbc-securities"
              },
              {
                "type": "per_trade_pct",
                "market": "HK",
                "sourceUrl": "https://www.ocbc.com/personal-banking/investments/fees-and-charges.page",
                "hint": "HK market online commission % and minimum",
                "adapter": "ocbc-securities"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.15,
                "currency": "PCT",
                "asOf": "2026-10-05",
                "source": "https://www.ocbc.com/personal-banking/investments/fees-and-charges.page",
                "adapter": "ocbc-securities",
                "lastRunOk": false
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 25,
                "currency": "SGD",
                "asOf": "2026-10-05",
                "source": "https://www.ocbc.com/personal-banking/investments/fees-and-charges.page",
                "adapter": "ocbc-securities",
                "lastRunOk": false
              },
              {
                "type": "per_trade_pct",
                "market": "US",
                "value": 0.15,
                "currency": "PCT",
                "asOf": "2026-10-05",
                "source": "https://www.ocbc.com/personal-banking/investments/fees-and-charges.page",
                "adapter": "ocbc-securities",
                "lastRunOk": false
              },
              {
                "type": "per_trade_min",
                "market": "US",
                "value": 20,
                "currency": "USD",
                "asOf": "2026-10-05",
                "source": "https://www.ocbc.com/personal-banking/investments/fees-and-charges.page",
                "adapter": "ocbc-securities",
                "lastRunOk": false
              },
              {
                "type": "per_trade_pct",
                "market": "HK",
                "value": 0.15,
                "currency": "PCT",
                "asOf": "2026-10-05",
                "source": "https://www.ocbc.com/personal-banking/investments/fees-and-charges.page",
                "adapter": "ocbc-securities",
                "lastRunOk": false
              },
              {
                "type": "per_trade_min",
                "market": "HK",
                "value": 150,
                "currency": "HKD",
                "asOf": "2026-10-05",
                "source": "https://www.ocbc.com/personal-banking/investments/fees-and-charges.page",
                "adapter": "ocbc-securities",
                "lastRunOk": false
              }
            ]
          },
          {
            "id": "uob-kay-hian",
            "name": "UOB Kay Hian",
            "officialLink": "https://uobkh.com.sg",
            "tags": [
              "CDP-linked",
              "SG",
              "US",
              "HK",
              "Custodian option"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://uobkh.com.sg/en/faq/article/equities",
                "hint": "Cash/Margin Account SGX commission % tiers by contract value, and minimum commission",
                "adapter": "uob-kay-hian"
              },
              {
                "type": "per_trade_pct",
                "market": "US",
                "sourceUrl": "https://uobkh.com.sg/en/faq/article/equities",
                "hint": "US Cash Account commission % and minimum in USD",
                "adapter": "uob-kay-hian"
              },
              {
                "type": "per_trade_pct",
                "market": "HK",
                "sourceUrl": "https://uobkh.com.sg/en/faq/article/equities",
                "hint": "HK Cash Account commission % tiers and minimum in HKD",
                "adapter": "uob-kay-hian"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.275,
                "currency": "PCT",
                "note": "Cash/Margin Account, contract value up to SGD50,000",
                "asOf": "2026-12-28",
                "source": "https://uobkh.com.sg/en/faq/article/equities",
                "adapter": "uob-kay-hian",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 25,
                "currency": "SGD",
                "asOf": "2026-12-28",
                "source": "https://uobkh.com.sg/en/faq/article/equities",
                "adapter": "uob-kay-hian",
                "lastRunOk": true
              },
              {
                "type": "per_trade_pct",
                "market": "US",
                "value": 0.3,
                "currency": "PCT",
                "note": "Cash Account flat rate",
                "asOf": "2026-12-28",
                "source": "https://uobkh.com.sg/en/faq/article/equities",
                "adapter": "uob-kay-hian",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "US",
                "value": 20,
                "currency": "USD",
                "asOf": "2026-12-28",
                "source": "https://uobkh.com.sg/en/faq/article/equities",
                "adapter": "uob-kay-hian",
                "lastRunOk": true
              },
              {
                "type": "per_trade_pct",
                "market": "HK",
                "value": 0.25,
                "currency": "PCT",
                "note": "Cash Account, contract value up to HKD250,000",
                "asOf": "2026-12-28",
                "source": "https://uobkh.com.sg/en/faq/article/equities",
                "adapter": "uob-kay-hian",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "HK",
                "value": 100,
                "currency": "HKD",
                "asOf": "2026-12-28",
                "source": "https://uobkh.com.sg/en/faq/article/equities",
                "adapter": "uob-kay-hian",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "maybank-securities",
            "name": "Maybank Securities",
            "officialLink": "https://www.maybank.com/investment-banking/sg/index.page",
            "tags": [
              "CDP-linked",
              "SG",
              "US",
              "HK"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.maybank.com/investment-banking/sg/help_centre/pricing/stocks.page",
                "hint": "Singapore market online/mobile commission % tiers by contract value, and minimum in SGD",
                "adapter": "maybank-securities"
              },
              {
                "type": "per_trade_pct",
                "market": "US",
                "sourceUrl": "https://www.maybank.com/investment-banking/sg/help_centre/pricing/stocks.page",
                "hint": "United States market online commission % and minimum in USD",
                "adapter": "maybank-securities"
              },
              {
                "type": "per_trade_pct",
                "market": "HK",
                "sourceUrl": "https://www.maybank.com/investment-banking/sg/help_centre/pricing/stocks.page",
                "hint": "Hong Kong market online commission % tiers and minimum in HKD",
                "adapter": "maybank-securities"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.275,
                "currency": "PCT",
                "note": "Online/Mobile, Cash/Margin, contract value up to SGD50,000",
                "asOf": "2026-12-21",
                "source": "https://www.maybank.com/investment-banking/sg/help_centre/pricing/stocks.page",
                "adapter": "maybank-securities",
                "lastRunOk": false
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 25,
                "currency": "SGD",
                "asOf": "2026-12-21",
                "source": "https://www.maybank.com/investment-banking/sg/help_centre/pricing/stocks.page",
                "adapter": "maybank-securities",
                "lastRunOk": false
              },
              {
                "type": "per_trade_pct",
                "market": "US",
                "value": 0.3,
                "currency": "PCT",
                "note": "Online/Mobile, Cash/Margin",
                "asOf": "2026-12-21",
                "source": "https://www.maybank.com/investment-banking/sg/help_centre/pricing/stocks.page",
                "adapter": "maybank-securities",
                "lastRunOk": false
              },
              {
                "type": "per_trade_min",
                "market": "US",
                "value": 20,
                "currency": "USD",
                "asOf": "2026-12-21",
                "source": "https://www.maybank.com/investment-banking/sg/help_centre/pricing/stocks.page",
                "adapter": "maybank-securities",
                "lastRunOk": false
              },
              {
                "type": "per_trade_pct",
                "market": "HK",
                "value": 0.25,
                "currency": "PCT",
                "note": "Online/Mobile, Cash/Margin, contract value up to HKD250,000",
                "asOf": "2026-12-21",
                "source": "https://www.maybank.com/investment-banking/sg/help_centre/pricing/stocks.page",
                "adapter": "maybank-securities",
                "lastRunOk": false
              },
              {
                "type": "per_trade_min",
                "market": "HK",
                "value": 100,
                "currency": "HKD",
                "asOf": "2026-12-21",
                "source": "https://www.maybank.com/investment-banking/sg/help_centre/pricing/stocks.page",
                "adapter": "maybank-securities",
                "lastRunOk": false
              }
            ]
          },
          {
            "id": "cgs-international",
            "name": "CGS International Securities (CGS iTrade)",
            "officialLink": "https://www.cgsi.com.sg",
            "tags": [
              "CDP-linked",
              "SG",
              "US",
              "HK"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://itrade.cgsi.com.sg/app/help.client.services.z?cat=01&subcat=01_05",
                "hint": "CGS iTrade Singapore online commission % and minimum for SGX trades",
                "adapter": "cgs-international"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.275,
                "currency": "PCT",
                "note": "Online/Mobile, CDP Linked account, contract value up to SGD50,000",
                "asOf": "2026-10-19",
                "source": "https://itrade.cgsi.com.sg/app/help.client.services.z?cat=01&subcat=01_05",
                "adapter": "cgs-international",
                "lastRunOk": false
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 25,
                "currency": "SGD",
                "asOf": "2026-10-19",
                "source": "https://itrade.cgsi.com.sg/app/help.client.services.z?cat=01&subcat=01_05",
                "adapter": "cgs-international",
                "lastRunOk": false
              }
            ]
          }
        ],
        "steps": [
          {
            "title": "Compare providers and account types",
            "detail": "Weigh commission rates, minimums and platform features across CDP-linked brokers.",
            "link": "https://eservices.mas.gov.sg/fid"
          },
          {
            "title": "Open a CDP Securities account",
            "detail": "Apply via Singpass MyInfo, or the paper form if you're not a Citizen/PR.",
            "link": "https://www.sgx.com/securities/retail-investor/apply-cdp-securities-account"
          },
          {
            "title": "Apply for a trading account with your chosen broker",
            "detail": "Most brokers let you apply online and link your CDP account during onboarding.",
            "link": "https://eservices.mas.gov.sg/fid"
          },
          {
            "title": "Fund your account",
            "detail": "Transfer via PayNow, FAST or GIRO depending on the broker.",
            "link": "https://www.abs.org.sg/consumer-banking/pay-now"
          },
          {
            "title": "Place your first trade",
            "detail": "Start with a small position while you get familiar with the platform.",
            "link": "https://www.sgx.com/securities/retail-investor/apply-cdp-securities-account"
          }
        ],
        "officialLink": "https://www.sgx.com/securities/retail-investor/apply-cdp-securities-account"
      },
      {
        "id": "b-custodian-app",
        "name": "Custodian / App-Based Brokers",
        "category": "App-based",
        "icon": "phone",
        "summary": "Mobile-first brokers that hold your shares in a custodian (trust) structure rather than in your own CDP name, usually with lower fees and faster account opening.",
        "analogy": "Like keeping valuables in a bank's safe deposit box under the bank's custodial arrangement — convenient and low-cost, just not titled directly to you at the registry.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 4,
        "complexity": 2,
        "pros": [
          "Often the lowest commissions and platform fees among SG-accessible brokers",
          "Fast, fully digital account opening — usually minutes, not days",
          "Fractional share investing available on some platforms for US stocks",
          "Slick mobile apps with built-in charting, news and community features"
        ],
        "cons": [
          "Shares are held in the broker's custodian/trust structure, not your own CDP name",
          "Corporate action handling (rights issues, AGM votes) may be less direct than CDP-linked",
          "Newer entrants have a shorter regulatory track record than the established local brokers",
          "Promotional zero-commission periods often revert to standard fees after a set time"
        ],
        "bestFor": "Cost-conscious, mobile-first investors comfortable with a custodian holding structure.",
        "eligibility": "18 years or older; account opening usually via Singpass MyInfo or passport/ID upload.",
        "relatedIds": [
          "m-diy-broker",
          "p-sgx-stocks",
          "p-us-hk-stocks",
          "p-etf",
          "b-cdp-local",
          "b-international"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [
          {
            "id": "moomoo-sg",
            "name": "moomoo SG",
            "officialLink": "https://www.moomoo.com/sg",
            "tags": [
              "Custodian",
              "App-based",
              "SG",
              "US",
              "HK",
              "China"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.moomoo.com/sg/support/topic5_118",
                "hint": "SG stocks/ETFs/REITs Commission % + Platform Fee % and minimums (Help Center Fee Schedule, not the marketing pricing page)",
                "adapter": "moomoo-sg"
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "sourceUrl": "https://www.moomoo.com/sg/support/topic5_118",
                "hint": "Combined Commission + Platform Fee minimum per order, SGD",
                "adapter": "moomoo-sg"
              },
              {
                "type": "per_trade_flat",
                "market": "US",
                "sourceUrl": "https://www.moomoo.com/sg/support/topic5_76",
                "hint": "US stocks/ETFs Platform Fee per order in USD (commission is $0, permanent zero-commission policy)",
                "adapter": "moomoo-sg"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.06,
                "currency": "PCT",
                "note": "Combines Commission (0.03%, min SGD 0.99/order) + Platform Fee (0.03%, min SGD 0.99/order) — the two are structurally identical, so combining them is exact.",
                "asOf": "2026-12-28",
                "source": "https://www.moomoo.com/sg/support/topic5_118",
                "adapter": "moomoo-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 1.98,
                "currency": "SGD",
                "asOf": "2026-12-28",
                "source": "https://www.moomoo.com/sg/support/topic5_118",
                "adapter": "moomoo-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_flat",
                "market": "US",
                "value": 0.99,
                "currency": "USD",
                "source": "https://www.moomoo.com/sg/support/topic5_76",
                "note": "Commission is USD $0 (moomoo's \"permanent zero commissions\" policy for eligible clients). This is the Platform Fee, fixed default tier per order.",
                "asOf": "2026-12-28",
                "adapter": "moomoo-sg",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "tiger-brokers-sg",
            "name": "Tiger Brokers SG",
            "officialLink": "https://www.itiger.com/sg",
            "tags": [
              "Custodian",
              "App-based",
              "SG",
              "US",
              "HK",
              "Australia"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.itiger.com/sg/commissions",
                "hint": "SG stock commission % per order (excludes separate Platform Fee), with minimum in SGD",
                "adapter": "tiger-brokers-sg"
              },
              {
                "type": "per_trade_min",
                "market": "US",
                "sourceUrl": "https://www.itiger.com/sg/commissions",
                "hint": "US stock commission minimum per order in USD (per-share pricing, excludes separate Platform Fee)",
                "adapter": "tiger-brokers-sg"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.03,
                "currency": "PCT",
                "label": "Commission",
                "asOf": "2026-12-28",
                "source": "https://www.itiger.com/sg/commissions",
                "adapter": "tiger-brokers-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 0.99,
                "currency": "SGD",
                "label": "Commission minimum",
                "asOf": "2026-12-28",
                "source": "https://www.itiger.com/sg/commissions",
                "adapter": "tiger-brokers-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_pct",
                "market": "SG",
                "group": "platform",
                "value": 0.03,
                "currency": "PCT",
                "label": "Platform fee",
                "asOf": "2026-12-28",
                "source": "https://www.itiger.com/sg/commissions",
                "adapter": "tiger-brokers-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "group": "platform",
                "value": 1,
                "currency": "SGD",
                "label": "Platform fee minimum",
                "asOf": "2026-12-28",
                "source": "https://www.itiger.com/sg/commissions",
                "adapter": "tiger-brokers-sg",
                "lastRunOk": true
              },
              {
                "type": "per_share",
                "market": "US",
                "value": 0.005,
                "currency": "USD",
                "label": "Commission per share",
                "asOf": "2026-12-28",
                "source": "https://www.itiger.com/sg/commissions",
                "adapter": "tiger-brokers-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "US",
                "value": 0.99,
                "currency": "USD",
                "label": "Commission minimum",
                "asOf": "2026-12-28",
                "source": "https://www.itiger.com/sg/commissions",
                "adapter": "tiger-brokers-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_max_pct",
                "market": "US",
                "value": 0.5,
                "currency": "PCT",
                "label": "Commission cap (% of trade value)",
                "asOf": "2026-12-28",
                "source": "https://www.itiger.com/sg/commissions",
                "adapter": "tiger-brokers-sg",
                "lastRunOk": true
              },
              {
                "type": "per_share",
                "market": "US",
                "group": "platform",
                "value": 0.005,
                "currency": "USD",
                "label": "Platform fee per share",
                "asOf": "2026-12-28",
                "source": "https://www.itiger.com/sg/commissions",
                "adapter": "tiger-brokers-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "US",
                "group": "platform",
                "value": 1,
                "currency": "USD",
                "label": "Platform fee minimum",
                "asOf": "2026-12-28",
                "source": "https://www.itiger.com/sg/commissions",
                "adapter": "tiger-brokers-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_max_pct",
                "market": "US",
                "group": "platform",
                "value": 0.5,
                "currency": "PCT",
                "label": "Platform fee cap (% of trade value)",
                "asOf": "2026-12-28",
                "source": "https://www.itiger.com/sg/commissions",
                "adapter": "tiger-brokers-sg",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "webull-sg",
            "name": "Webull SG",
            "officialLink": "https://www.webull.com.sg",
            "tags": [
              "Custodian",
              "App-based",
              "SG",
              "US"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.webull.com.sg/pricing",
                "hint": "Standard SG stock commission % and minimum after any first-year promotion",
                "adapter": "webull-sg"
              },
              {
                "type": "per_trade_flat",
                "market": "US",
                "sourceUrl": "https://www.webull.com.sg/pricing",
                "hint": "US stock/ETF commission and platform fee for Webull SG",
                "adapter": "webull-sg"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.025,
                "currency": "PCT",
                "note": "Standard rate after the 1-year commission-free promo period for new clients ends.",
                "asOf": "2026-12-28",
                "source": "https://www.webull.com.sg/pricing",
                "adapter": "webull-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 0.8,
                "currency": "SGD",
                "asOf": "2026-12-28",
                "source": "https://www.webull.com.sg/pricing",
                "adapter": "webull-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_flat",
                "market": "US",
                "value": 0,
                "currency": "USD",
                "note": "Webull SG advertises \"Truly $0 fees for US Stocks & ETFs\" — both commission and platform fee are $0 (not a time-limited promo, unlike the SG-market rate).",
                "asOf": "2026-12-28",
                "source": "https://www.webull.com.sg/pricing",
                "adapter": "webull-sg",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "usmart-sg",
            "name": "uSMART SG",
            "officialLink": "https://www.usmart.sg",
            "tags": [
              "Custodian",
              "App-based",
              "SG",
              "US",
              "HK"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.usmart.sg/pricing",
                "hint": "SG Stock Fees table: uSMART SG Commission % (Online Rate, no minimum)",
                "adapter": "usmart-sg"
              },
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.usmart.sg/pricing",
                "hint": "SG Stock Fees table: uSMART SG Platform Fee % (Online Rate, no minimum)",
                "adapter": "usmart-sg"
              },
              {
                "type": "per_trade_flat",
                "market": "US",
                "sourceUrl": "https://www.usmart.sg/pricing",
                "hint": "US Stock Fees table: Commission for stock price >= USD 40 (Online Rate, ASEAN/Japan/Korea/Taiwan tier)",
                "adapter": "usmart-sg"
              },
              {
                "type": "per_trade_flat",
                "market": "US",
                "sourceUrl": "https://www.usmart.sg/pricing",
                "hint": "US Stock Fees table: Platform Fee for stock price >= USD 40 (Online Rate, fixed per order)",
                "adapter": "usmart-sg"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.02,
                "currency": "PCT",
                "label": "Commission",
                "asOf": "2026-11-30",
                "source": "https://www.usmart.sg/pricing",
                "adapter": "usmart-sg",
                "lastRunOk": false
              },
              {
                "type": "per_trade_pct",
                "market": "SG",
                "group": "platform",
                "value": 0.03,
                "currency": "PCT",
                "label": "Platform fee",
                "asOf": "2026-11-30",
                "source": "https://www.usmart.sg/pricing",
                "adapter": "usmart-sg",
                "lastRunOk": false
              },
              {
                "type": "per_trade_flat",
                "market": "US",
                "value": 0,
                "currency": "USD",
                "label": "Commission",
                "note": "Online rate at any share price (ASEAN/Japan/Korea/Taiwan client tier).",
                "asOf": "2026-11-30",
                "source": "https://www.usmart.sg/pricing",
                "adapter": "usmart-sg",
                "lastRunOk": false
              },
              {
                "type": "per_trade_flat",
                "market": "US",
                "group": "platform",
                "value": 0.88,
                "currency": "USD",
                "label": "Platform fee",
                "sharePrice": {
                  "from": 40
                },
                "note": "Online rate, ASEAN/Japan/Korea/Taiwan client tier; the tier follows the calculator's typical share price.",
                "asOf": "2026-11-30",
                "source": "https://www.usmart.sg/pricing",
                "adapter": "usmart-sg",
                "lastRunOk": false
              },
              {
                "type": "per_share",
                "market": "US",
                "group": "platform",
                "value": 0.005,
                "currency": "USD",
                "label": "Platform fee per share",
                "sharePrice": {
                  "below": 40
                },
                "note": "Online rate, ASEAN/Japan/Korea/Taiwan client tier; the tier follows the calculator's typical share price.",
                "asOf": "2026-11-30",
                "source": "https://www.usmart.sg/pricing",
                "adapter": "usmart-sg",
                "lastRunOk": false
              },
              {
                "type": "per_trade_min",
                "market": "US",
                "group": "platform",
                "value": 1,
                "currency": "USD",
                "label": "Platform fee minimum",
                "sharePrice": {
                  "below": 40
                },
                "asOf": "2026-11-30",
                "source": "https://www.usmart.sg/pricing",
                "adapter": "usmart-sg",
                "lastRunOk": false
              },
              {
                "type": "per_trade_max_pct",
                "market": "US",
                "group": "platform",
                "value": 1,
                "currency": "PCT",
                "label": "Platform fee cap",
                "sharePrice": {
                  "below": 40
                },
                "asOf": "2026-11-30",
                "source": "https://www.usmart.sg/pricing",
                "adapter": "usmart-sg",
                "lastRunOk": false
              }
            ]
          },
          {
            "id": "longbridge-sg",
            "name": "Longbridge SG",
            "officialLink": "https://longbridge.com/sg",
            "tags": [
              "Custodian",
              "App-based",
              "SG",
              "US",
              "HK"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_flat",
                "market": "SG",
                "sourceUrl": "https://longbridge.com/sg/pricing",
                "hint": "Singapore card: Commission ($0, \"Lifetime Free\")",
                "adapter": "longbridge-sg"
              },
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://longbridge.com/sg/pricing",
                "hint": "Singapore card: Platform Fee % (wait for hydration — the % briefly shows a placeholder 0% before the real rate loads)",
                "adapter": "longbridge-sg"
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "sourceUrl": "https://longbridge.com/sg/pricing",
                "hint": "Singapore card: Platform Fee minimum per order (SGD)",
                "adapter": "longbridge-sg"
              },
              {
                "type": "per_trade_flat",
                "market": "US",
                "sourceUrl": "https://longbridge.com/sg/pricing",
                "hint": "United States card: Commission ($0, \"Lifetime Free\")",
                "adapter": "longbridge-sg"
              },
              {
                "type": "per_trade_min",
                "market": "US",
                "sourceUrl": "https://longbridge.com/sg/pricing",
                "hint": "United States card: Platform Fee minimum per order (USD, per-share pricing)",
                "adapter": "longbridge-sg"
              }
            ],
            "fees": [
              {
                "type": "per_trade_flat",
                "market": "SG",
                "value": 0,
                "currency": "SGD",
                "label": "Commission",
                "note": "\"Lifetime Free\" promotional commission — the site's current standard headline rate.",
                "asOf": "2026-11-16",
                "source": "https://longbridge.com/sg/pricing",
                "adapter": "longbridge-sg",
                "lastRunOk": false
              },
              {
                "type": "per_trade_pct",
                "market": "SG",
                "group": "platform",
                "value": 0.03,
                "currency": "PCT",
                "label": "Platform fee",
                "asOf": "2026-11-16",
                "source": "https://longbridge.com/sg/pricing",
                "adapter": "longbridge-sg",
                "lastRunOk": false
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "group": "platform",
                "value": 0.99,
                "currency": "SGD",
                "label": "Platform fee minimum",
                "asOf": "2026-11-16",
                "source": "https://longbridge.com/sg/pricing",
                "adapter": "longbridge-sg",
                "lastRunOk": false
              },
              {
                "type": "per_trade_flat",
                "market": "US",
                "value": 0,
                "currency": "USD",
                "label": "Commission",
                "note": "\"Lifetime Free\" promotional commission — the site's current standard headline rate.",
                "asOf": "2026-11-16",
                "source": "https://longbridge.com/sg/pricing",
                "adapter": "longbridge-sg",
                "lastRunOk": false
              },
              {
                "type": "per_share",
                "market": "US",
                "group": "platform",
                "value": 0.005,
                "currency": "USD",
                "label": "Platform fee per share",
                "asOf": "2026-11-16",
                "source": "https://longbridge.com/sg/pricing",
                "adapter": "longbridge-sg",
                "lastRunOk": false
              },
              {
                "type": "per_trade_min",
                "market": "US",
                "group": "platform",
                "value": 0.99,
                "currency": "USD",
                "label": "Platform fee minimum",
                "asOf": "2026-11-16",
                "source": "https://longbridge.com/sg/pricing",
                "adapter": "longbridge-sg",
                "lastRunOk": false
              }
            ]
          },
          {
            "id": "syfe-trade",
            "name": "Syfe Trade",
            "officialLink": "https://www.syfe.com/trade",
            "tags": [
              "Custodian",
              "App-based",
              "SG",
              "US",
              "HK"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.syfe.com/pricing",
                "hint": "SG brokerage commission % and minimum, Blue (base) tier, on the combined Syfe pricing page",
                "adapter": "syfe"
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "sourceUrl": "https://www.syfe.com/pricing",
                "hint": "SG brokerage minimum per trade, Blue (base) tier",
                "adapter": "syfe"
              },
              {
                "type": "per_trade_flat",
                "market": "US",
                "sourceUrl": "https://www.syfe.com/pricing",
                "hint": "US stock/ETF commission ($0 commission and $0 platform fee on all US trades)",
                "adapter": "syfe"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.06,
                "currency": "PCT",
                "note": "Base (Blue) tier rate; lower rates apply at higher membership tiers (see page).",
                "asOf": "2026-10-05",
                "source": "https://www.syfe.com/pricing",
                "adapter": "syfe",
                "lastRunOk": false
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 1.98,
                "currency": "SGD",
                "asOf": "2026-10-05",
                "source": "https://www.syfe.com/pricing",
                "adapter": "syfe",
                "lastRunOk": false
              },
              {
                "type": "per_trade_flat",
                "market": "US",
                "value": 0,
                "currency": "USD",
                "note": "$0 commission and $0 platform fee on all US trades, across all tiers.",
                "asOf": "2026-10-05",
                "source": "https://www.syfe.com/pricing",
                "adapter": "syfe",
                "lastRunOk": false
              }
            ]
          }
        ],
        "steps": [
          {
            "title": "Download the app and sign up",
            "detail": "Registration is usually fully digital, via Singpass MyInfo or ID upload.",
            "link": "https://www.singpass.gov.sg/main/"
          },
          {
            "title": "Verify your identity",
            "detail": "Upload NRIC/passport and proof of address if not using MyInfo.",
            "link": "https://www.singpass.gov.sg/main/"
          },
          {
            "title": "Fund your account",
            "detail": "Link a local bank account via PayNow or FAST transfer.",
            "link": "https://www.abs.org.sg/consumer-banking/pay-now"
          },
          {
            "title": "For US shares, submit a W-8BEN form",
            "detail": "Usually completed digitally within the app before you can trade US stocks.",
            "link": "https://www.irs.gov/forms-pubs/about-form-w-8-ben"
          },
          {
            "title": "Place your first trade",
            "detail": "Check whether shares are custodian-held before deciding position size.",
            "link": "https://eservices.mas.gov.sg/fid"
          }
        ],
        "officialLink": "https://www.moomoo.com/sg"
      },
      {
        "id": "b-international",
        "name": "International Brokers",
        "category": "International",
        "icon": "globe",
        "summary": "Large global brokers offering access to dozens of exchanges worldwide from a single account, popular with investors who trade beyond SG/US/HK or want institutional-grade tools.",
        "analogy": "Like a universal travel adapter — one account plugs you into markets all over the world.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 4,
        "complexity": 4,
        "pros": [
          "Access to a very wide range of global exchanges and instruments from one account",
          "Generally very competitive commissions, especially for active or larger traders",
          "Sophisticated trading tools, order types and research",
          "Strong regulatory pedigree with operations across many jurisdictions"
        ],
        "cons": [
          "Interfaces can be overwhelming for a first-time investor",
          "Inactivity or account-level fees may apply depending on the tier",
          "Customer support is less localised than a Singapore-based broker",
          "Currency conversion and multi-currency account management add a layer of complexity"
        ],
        "bestFor": "Investors who want global market access and are comfortable with a more complex platform.",
        "eligibility": "18 years or older; account opening via online application with identity verification.",
        "relatedIds": [
          "m-diy-broker",
          "p-us-hk-stocks",
          "p-etf",
          "p-options-cfd",
          "b-custodian-app"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [
          {
            "id": "interactive-brokers-sg",
            "name": "Interactive Brokers Singapore",
            "officialLink": "https://www.interactivebrokers.com.sg",
            "tags": [
              "International",
              "SG",
              "US",
              "HK",
              "Global"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_min",
                "market": "US",
                "sourceUrl": "https://www.interactivebrokers.com.sg/en/pricing/commissions-stocks.php",
                "hint": "IBKR Pro Fixed plan per-share commission minimum per order for US stocks (Singapore tab)",
                "adapter": "interactive-brokers-sg"
              },
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.interactivebrokers.com.sg/en/pricing/commissions-stocks.php",
                "hint": "IBKR Pro Fixed plan SGX commission % and minimum for Interactive Brokers Singapore (Singapore SGD tab)",
                "adapter": "interactive-brokers-sg"
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "sourceUrl": "https://www.interactivebrokers.com.sg/en/pricing/commissions-stocks.php",
                "hint": "IBKR Pro Fixed plan SGX minimum per order, SGD",
                "adapter": "interactive-brokers-sg"
              },
              {
                "type": "fx_spread_pct",
                "market": "ALL",
                "sourceUrl": "https://www.interactivebrokers.com.sg/en/pricing/commissions-spot-currencies.php",
                "hint": "Auto currency conversion markup % (display-only; manual FX is bps with a minimum and is not stored)",
                "adapter": "interactive-brokers-sg"
              }
            ],
            "fees": [
              {
                "type": "fx_spread_pct",
                "market": "ALL",
                "value": 0.03,
                "currency": "PCT",
                "label": "Auto currency conversion markup",
                "source": "https://www.interactivebrokers.com.sg/en/pricing/commissions-spot-currencies.php",
                "note": "Typical markup IBKR adds to the rate for automatic conversions. Converting manually instead is priced per trade with a minimum (see page). Shown for information; not included in cost totals.",
                "asOf": "2026-12-28",
                "adapter": "interactive-brokers-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.08,
                "currency": "PCT",
                "note": "IBKR Pro Fixed pricing plan (not Tiered, not IBKR Lite).",
                "asOf": "2026-12-28",
                "source": "https://www.interactivebrokers.com.sg/en/pricing/commissions-stocks.php",
                "adapter": "interactive-brokers-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 2.5,
                "currency": "SGD",
                "asOf": "2026-12-28",
                "source": "https://www.interactivebrokers.com.sg/en/pricing/commissions-stocks.php",
                "adapter": "interactive-brokers-sg",
                "lastRunOk": true
              },
              {
                "type": "per_share",
                "market": "US",
                "value": 0.005,
                "currency": "USD",
                "label": "Commission per share",
                "note": "IBKR Pro Fixed pricing plan.",
                "asOf": "2026-12-28",
                "source": "https://www.interactivebrokers.com.sg/en/pricing/commissions-stocks.php",
                "adapter": "interactive-brokers-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "US",
                "value": 1,
                "currency": "USD",
                "label": "Minimum per order",
                "asOf": "2026-12-28",
                "source": "https://www.interactivebrokers.com.sg/en/pricing/commissions-stocks.php",
                "adapter": "interactive-brokers-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_max_pct",
                "market": "US",
                "value": 1,
                "currency": "PCT",
                "label": "Maximum per order (% of trade value)",
                "asOf": "2026-12-28",
                "source": "https://www.interactivebrokers.com.sg/en/pricing/commissions-stocks.php",
                "adapter": "interactive-brokers-sg",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "saxo-markets-sg",
            "name": "Saxo Markets Singapore",
            "officialLink": "https://www.home.saxo/en-sg",
            "tags": [
              "International",
              "SG",
              "US",
              "HK",
              "Global"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.home.saxo/en-sg/rates-and-conditions/stocks/commissions",
                "hint": "Singapore Exchange row, Classic tier commission % and minimum in SGD",
                "adapter": "saxo-markets-sg"
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "sourceUrl": "https://www.home.saxo/en-sg/rates-and-conditions/stocks/commissions",
                "hint": "Singapore Exchange row, Classic tier minimum in SGD",
                "adapter": "saxo-markets-sg"
              },
              {
                "type": "per_trade_pct",
                "market": "US",
                "sourceUrl": "https://www.home.saxo/en-sg/rates-and-conditions/stocks/commissions",
                "hint": "NASDAQ row, Classic tier commission % and minimum in USD",
                "adapter": "saxo-markets-sg"
              },
              {
                "type": "per_trade_min",
                "market": "US",
                "sourceUrl": "https://www.home.saxo/en-sg/rates-and-conditions/stocks/commissions",
                "hint": "NASDAQ row, Classic tier minimum in USD",
                "adapter": "saxo-markets-sg"
              },
              {
                "type": "fx_spread_pct",
                "market": "ALL",
                "sourceUrl": "https://www.help.saxo/hc/en-sg/articles/360019476437-What-are-the-currency-conversion-fees-for-account-transfers",
                "hint": "Conversion fee % included in Saxo's conversion rate (display-only)",
                "adapter": "saxo-markets-sg"
              }
            ],
            "fees": [
              {
                "type": "fx_spread_pct",
                "market": "ALL",
                "value": 0.25,
                "currency": "PCT",
                "label": "Currency conversion fee",
                "source": "https://www.help.saxo/hc/en-sg/articles/360019476437-What-are-the-currency-conversion-fees-for-account-transfers",
                "note": "Built into Saxo's conversion rate when converting between currency sub-accounts. Shown for information; not included in cost totals.",
                "asOf": "2026-12-28",
                "adapter": "saxo-markets-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.08,
                "currency": "PCT",
                "note": "Classic (standard/entry) tier rate; Platinum and VIP tiers get lower rates at higher trading volumes (see page).",
                "asOf": "2026-12-28",
                "source": "https://www.home.saxo/en-sg/rates-and-conditions/stocks/commissions",
                "adapter": "saxo-markets-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 3,
                "currency": "SGD",
                "asOf": "2026-12-28",
                "source": "https://www.home.saxo/en-sg/rates-and-conditions/stocks/commissions",
                "adapter": "saxo-markets-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_pct",
                "market": "US",
                "value": 0.08,
                "currency": "PCT",
                "note": "Classic (standard/entry) tier rate; Platinum and VIP tiers get lower rates at higher trading volumes (see page).",
                "asOf": "2026-12-28",
                "source": "https://www.home.saxo/en-sg/rates-and-conditions/stocks/commissions",
                "adapter": "saxo-markets-sg",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "US",
                "value": 1,
                "currency": "USD",
                "asOf": "2026-12-28",
                "source": "https://www.home.saxo/en-sg/rates-and-conditions/stocks/commissions",
                "adapter": "saxo-markets-sg",
                "lastRunOk": true
              }
            ]
          }
        ],
        "steps": [
          {
            "title": "Compare account tiers",
            "detail": "Check whether a simplified (e.g. Lite-style) or full-feature tier suits you, and any account minimums.",
            "link": "https://eservices.mas.gov.sg/fid"
          },
          {
            "title": "Apply online",
            "detail": "Complete the application with identity and financial background information.",
            "link": "https://www.singpass.gov.sg/main/"
          },
          {
            "title": "Complete suitability/appropriateness checks",
            "detail": "MAS requires brokers to assess your understanding before enabling certain products.",
            "link": "https://www.mas.gov.sg/regulation"
          },
          {
            "title": "Fund your account",
            "detail": "Wire or transfer funds; note any currency conversion involved.",
            "link": "https://www.abs.org.sg/consumer-banking/pay-now"
          },
          {
            "title": "For US shares, submit a W-8BEN form",
            "detail": "Required before trading US-listed securities.",
            "link": "https://www.irs.gov/forms-pubs/about-form-w-8-ben"
          }
        ],
        "officialLink": "https://www.interactivebrokers.com.sg"
      },
      {
        "id": "b-bank-integrated",
        "name": "Bank-Integrated Brokers",
        "category": "Bank",
        "icon": "bank",
        "summary": "Brokerage accounts run by or tightly integrated with your everyday bank (DBS, OCBC, UOB), so you can view holdings and trade within the same banking app you already use.",
        "analogy": "Like having a savings account and a trading account under the same roof, viewable on one login.",
        "minAmount": "Varies — see official page",
        "riskLevel": 2,
        "liquidity": 4,
        "complexity": 2,
        "pros": [
          "Single login to view banking, savings and investments together",
          "Trusted, familiar brand if you already bank with them",
          "Funding and withdrawals are usually instant between your bank and trading accounts",
          "Branch support available if you prefer speaking to someone in person"
        ],
        "cons": [
          "Commissions can be higher than dedicated app-based custodian brokers",
          "Product range may nudge you toward the bank's own funds and structured products",
          "Trading platform is often less feature-rich than specialist brokers",
          "Account opening may require an existing deposit account with the bank"
        ],
        "bestFor": "Existing bank customers who value convenience and a single view of banking plus investments.",
        "eligibility": "Typically requires an active deposit/internet banking account with the bank.",
        "relatedIds": [
          "m-diy-broker",
          "m-bank-rsp",
          "p-sgx-stocks",
          "p-unit-trust",
          "b-cdp-local"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [
          {
            "id": "dbs-vickers-digibank",
            "name": "DBS Vickers via digibank",
            "officialLink": "https://www.dbsvickers.com",
            "tags": [
              "Bank-integrated",
              "CDP-linked",
              "SG",
              "US",
              "HK"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.dbsvickers.com/vickers/pricing/individualaccount-fullpricing",
                "hint": "SGX online commission % and minimum for DBS Vickers accounts linked to digibank",
                "adapter": "dbs-vickers-digibank"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.18,
                "currency": "PCT",
                "note": "Online Cash account, flat rate (not Cash Upfront)",
                "asOf": "2026-12-28",
                "source": "https://www.dbsvickers.com/vickers/pricing/individualaccount-fullpricing",
                "adapter": "dbs-vickers",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 27.25,
                "currency": "SGD",
                "note": "Online Cash account minimum commission, incl. GST",
                "asOf": "2026-12-28",
                "source": "https://www.dbsvickers.com/vickers/pricing/individualaccount-fullpricing",
                "adapter": "dbs-vickers",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "ocbc-securities-bank",
            "name": "OCBC Securities (Online Equities Account)",
            "officialLink": "https://www.ocbc.com/personal-banking/investments/online-equities-account.page",
            "tags": [
              "Bank-integrated",
              "CDP-linked",
              "SG",
              "US",
              "HK"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://www.ocbc.com/personal-banking/investments/fees-and-charges.page",
                "hint": "SGX online commission % and minimum for OCBC's Online Equities Account",
                "adapter": "ocbc-securities-bank"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.15,
                "currency": "PCT",
                "asOf": "2026-10-05",
                "source": "https://www.ocbc.com/personal-banking/investments/fees-and-charges.page",
                "adapter": "ocbc-securities",
                "lastRunOk": false
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 25,
                "currency": "SGD",
                "asOf": "2026-10-05",
                "source": "https://www.ocbc.com/personal-banking/investments/fees-and-charges.page",
                "adapter": "ocbc-securities",
                "lastRunOk": false
              }
            ]
          },
          {
            "id": "uob-kay-hian-tmrw",
            "name": "UOB Kay Hian via UOB TMRW",
            "officialLink": "https://uobkh.com.sg",
            "tags": [
              "Bank-integrated",
              "CDP-linked",
              "SG",
              "US",
              "HK"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "sourceUrl": "https://uobkh.com.sg/en/faq/article/equities",
                "hint": "SGX commission % tiers accessible through UOB's banking app integration",
                "adapter": "uob-kay-hian-tmrw"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "SG",
                "value": 0.275,
                "currency": "PCT",
                "note": "Cash/Margin Account, contract value up to SGD50,000",
                "asOf": "2026-12-28",
                "source": "https://uobkh.com.sg/en/faq/article/equities",
                "adapter": "uob-kay-hian",
                "lastRunOk": true
              },
              {
                "type": "per_trade_min",
                "market": "SG",
                "value": 25,
                "currency": "SGD",
                "asOf": "2026-12-28",
                "source": "https://uobkh.com.sg/en/faq/article/equities",
                "adapter": "uob-kay-hian",
                "lastRunOk": true
              }
            ]
          }
        ],
        "steps": [
          {
            "title": "Confirm you have the bank's deposit/internet banking account",
            "detail": "Bank-integrated trading typically requires an existing account with that bank.",
            "link": "https://www.singpass.gov.sg/main/"
          },
          {
            "title": "Apply for the linked trading account",
            "detail": "Apply in-app or online; many banks let existing customers skip re-verification.",
            "link": "https://eservices.mas.gov.sg/fid"
          },
          {
            "title": "Link or open a CDP account",
            "detail": "Needed if you want SGX shares registered in your own name.",
            "link": "https://www.sgx.com/securities/retail-investor/apply-cdp-securities-account"
          },
          {
            "title": "Fund your trading account",
            "detail": "Transfers between your bank account and trading account are usually instant.",
            "link": "https://www.abs.org.sg/consumer-banking/pay-now"
          },
          {
            "title": "Place your first trade",
            "detail": "Trade directly from the banking app or a linked broker portal.",
            "link": "https://eservices.mas.gov.sg/fid"
          }
        ],
        "officialLink": "https://www.dbsvickers.com"
      },
      {
        "id": "b-full-service",
        "name": "Full-Service / Remisier Brokers",
        "category": "Specialist",
        "icon": "handshake",
        "summary": "A human remisier or dealer manages your trades and gives market commentary, typically through one of the established local brokerages, for a higher commission than self-directed online trading.",
        "analogy": "Like using a travel agent instead of booking flights yourself — more personal service, at a higher cost.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 3,
        "complexity": 2,
        "pros": [
          "A dedicated remisier/dealer to call for trade execution and market updates",
          "Useful for investors less comfortable navigating an online platform themselves",
          "Can provide access to IPO allocations and research the remisier curates",
          "Offered as an option by most established CDP-linked brokers, so due diligence overlaps"
        ],
        "cons": [
          "Commissions are meaningfully higher than self-directed online trading",
          "Quality and incentives vary a lot by individual remisier",
          "Slower execution than placing your own online order",
          "Less transparency into why a particular trade is recommended unless you ask"
        ],
        "bestFor": "Investors who want a personal relationship and are willing to pay more for guided execution.",
        "eligibility": "18 years or older with a CDP Securities account; opened through the remisier's brokerage firm.",
        "relatedIds": [
          "m-diy-broker",
          "m-financial-adviser",
          "p-sgx-stocks",
          "b-cdp-local"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [],
        "steps": [
          {
            "title": "Choose a brokerage and ask to be assigned a remisier",
            "detail": "Most CDP-linked brokers (POEMS, UOB Kay Hian, DBS Vickers and others) offer this alongside online trading.",
            "link": "https://eservices.mas.gov.sg/fid"
          },
          {
            "title": "Open a CDP Securities account",
            "detail": "Needed so trades settle into your own name.",
            "link": "https://www.sgx.com/securities/retail-investor/apply-cdp-securities-account"
          },
          {
            "title": "Open the brokerage account under your remisier",
            "detail": "Complete the firm's standard account opening process, noting the remisier's code.",
            "link": "https://www.singpass.gov.sg/main/"
          },
          {
            "title": "Fund your account",
            "detail": "Transfer funds via PayNow, FAST or GIRO as instructed by the firm.",
            "link": "https://www.abs.org.sg/consumer-banking/pay-now"
          },
          {
            "title": "Place trades via phone or your remisier's guidance",
            "detail": "Confirm each order's price and quantity clearly before it's placed.",
            "link": "https://eservices.mas.gov.sg/fid"
          }
        ],
        "officialLink": "https://eservices.mas.gov.sg/fid"
      },
      {
        "id": "b-fund-platform",
        "name": "Fund Platforms",
        "category": "Specialist",
        "icon": "basket",
        "summary": "Broker-adjacent platforms specialised in unit trusts and funds across many fund houses, often bundled with advisory or robo-style portfolio options on the same account.",
        "analogy": "Like a fund supermarket where every aisle is a different fund manager, all checked out at one till.",
        "minAmount": "Varies — see official page",
        "riskLevel": 3,
        "liquidity": 3,
        "complexity": 2,
        "pros": [
          "Very wide fund shelf across many fund houses in one account",
          "Often lower sales charges than buying the same fund via a bank branch",
          "Some platforms combine self-directed fund buying with advisory portfolios",
          "Can consolidate cash, SRS and sometimes CPF fund holdings in one place"
        ],
        "cons": [
          "Platform fees apply even where sales charges are discounted or waived",
          "Primarily funds — not the venue for buying individual stocks directly",
          "Choice overload without a clear plan for what to buy",
          "Some products require extra risk acknowledgements before purchase"
        ],
        "bestFor": "Investors who want broad fund selection and lower sales charges than a bank branch.",
        "eligibility": "18 years or older; account opening via Singpass MyInfo or manual verification.",
        "relatedIds": [
          "m-fund-platform",
          "m-robo",
          "p-unit-trust",
          "p-etf"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [
          {
            "id": "fsmone-platform",
            "name": "FSMOne (FSM Global)",
            "officialLink": "https://fsm.global/sg/home",
            "tags": [
              "Fund platform",
              "SG",
              "US",
              "HK",
              "CPF",
              "SRS"
            ],
            "feeSpecs": [
              {
                "type": "sales_charge_pct",
                "market": "ALL",
                "sourceUrl": "https://fsm.global/sg/pricing-structure",
                "hint": "Permanent sales charge % (headline: \"permanent 0% sales charge\")",
                "adapter": "fsmone"
              },
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "sourceUrl": "https://fsm.global/sg/pricing-structure",
                "hint": "Funds tab: \"All other funds\" quarterly platform fee % (annualise x4) — non-Diamond-tier, non-CPF rate",
                "adapter": "fsmone"
              }
            ],
            "fees": [
              {
                "type": "sales_charge_pct",
                "market": "ALL",
                "value": 0,
                "currency": "PCT",
                "note": "Permanent 0% sales charge on funds.",
                "asOf": "2026-12-28",
                "source": "https://fsm.global/sg/pricing-structure",
                "adapter": "fsmone",
                "lastRunOk": true
              },
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "value": 0.35,
                "currency": "PCT",
                "label": "Platform fee (annualised)",
                "note": "Standard (non-Diamond-tier) rate for Cash/SRS holdings; CPF investments and Diamond-tier clients are priced separately (see page). Fixed Income Funds are charged 0.05%/quarter (0.2%/year annualised) instead. Annualised from the published 0.0875%-per-quarter rate.",
                "asOf": "2026-12-28",
                "source": "https://fsm.global/sg/pricing-structure",
                "adapter": "fsmone",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "endowus-platform",
            "name": "Endowus",
            "officialLink": "https://endowus.com",
            "tags": [
              "Fund platform",
              "Robo-advisor",
              "SG",
              "CPF",
              "SRS"
            ],
            "feeSpecs": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "sourceUrl": "https://endowus.com/pricing",
                "hint": "Access fee (%) tiers, Cash — Long-Term Wealth (\"All Endowus Fees at a Glance\" table)",
                "adapter": "endowus"
              }
            ],
            "fees": [
              {
                "type": "aum_annual_pct",
                "market": "ALL",
                "value": 0.6,
                "currency": "PCT",
                "tiers": [
                  {
                    "upTo": 200000,
                    "value": 0.6
                  },
                  {
                    "upTo": 1000000,
                    "value": 0.5
                  },
                  {
                    "upTo": 5000000,
                    "value": 0.35
                  },
                  {
                    "upTo": null,
                    "value": 0.25
                  }
                ],
                "label": "Endowus Access Fee (Cash)",
                "asOf": "2026-12-21",
                "source": "https://endowus.com/pricing",
                "adapter": "endowus",
                "lastRunOk": false
              }
            ]
          }
        ],
        "steps": [
          {
            "title": "Open an account online",
            "detail": "Sign up via Singpass MyInfo or upload identification documents.",
            "link": "https://www.singpass.gov.sg/main/"
          },
          {
            "title": "Complete the Customer Knowledge Assessment",
            "detail": "Required before you can transact in unit trusts and other complex products.",
            "link": "https://www.mas.gov.sg/regulation"
          },
          {
            "title": "Fund your account",
            "detail": "Transfer cash, or link SRS/CPF if supported.",
            "link": "https://www.abs.org.sg/consumer-banking/pay-now"
          },
          {
            "title": "Compare and select funds",
            "detail": "Use fund fact sheets and expense ratios to compare options across fund houses.",
            "link": "https://fsm.global/sg/home"
          },
          {
            "title": "Place your order",
            "detail": "Buy as a lump sum or set up a regular savings plan.",
            "link": "https://fsm.global/sg/home"
          }
        ],
        "officialLink": "https://fsm.global/sg/home"
      },
      {
        "id": "b-crypto-exchange",
        "name": "MAS-Licensed Crypto Exchanges",
        "category": "Specialist",
        "icon": "warning",
        "summary": "Platforms licensed by MAS as Major Payment Institutions to offer Digital Payment Token (DPT) services, letting you buy, sell and hold cryptocurrencies. Crypto is highly volatile and not suitable for most beginner portfolios.",
        "analogy": "Like a currency exchange counter for a currency that can swing wildly in value overnight — the counter being licensed doesn't make the currency itself safe.",
        "minAmount": "Varies — see official page",
        "riskLevel": 5,
        "liquidity": 4,
        "complexity": 4,
        "pros": [
          "MAS licensing means the exchange itself meets baseline anti-money-laundering and operational standards",
          "24/7 market access and near-instant transfers between exchanges/wallets",
          "Wide range of digital assets available compared to traditional brokers",
          "Licensing is checkable directly on the MAS Financial Institutions Directory"
        ],
        "cons": [
          "Extreme price volatility — cryptocurrency values can fall sharply and rapidly",
          "MAS licensing regulates the exchange's conduct, not the safety of the underlying asset — you can still lose most or all of your money",
          "Not covered by SDIC deposit insurance or the same investor protections as securities",
          "Common target for scams — always transact only through the exchange's own licensed app or site"
        ],
        "bestFor": "Only experienced investors who understand and accept the risk of losing their entire investment; not a starting point for beginners.",
        "eligibility": "18 years or older; identity verification required. Always confirm current licensing status on the MAS Financial Institutions Directory before transacting, as licences and entities can change.",
        "relatedIds": [
          "p-crypto",
          "m-diy-broker"
        ],
        "feeSpecs": [],
        "fees": [],
        "providers": [
          {
            "id": "coinbase-sg",
            "name": "Coinbase Singapore",
            "officialLink": "https://www.coinbase.com/en-sg",
            "tags": [
              "MAS-licensed",
              "MPI",
              "DPT",
              "SG",
              "Global"
            ],
            "feeSpecs": [
              {
                "type": "other",
                "market": "SG",
                "sourceUrl": "https://help.coinbase.com/en/coinbase/trading-and-funding/pricing-and-fees/fees",
                "hint": "Coinbase / Coinbase Advanced Trade maker-taker fee schedule (%), label as 'Trading fee'",
                "adapter": "coinbase-sg"
              }
            ],
            "fees": []
          },
          {
            "id": "coinhako",
            "name": "Coinhako",
            "officialLink": "https://www.coinhako.com",
            "tags": [
              "MAS-licensed",
              "MPI",
              "DPT",
              "SG"
            ],
            "feeSpecs": [
              {
                "type": "other",
                "market": "SG",
                "sourceUrl": "https://help.coinhako.com/portal/en/kb/articles/coinhako-fees",
                "hint": "Coinhako spot trade, limit order and recurring buy fee percentages, label as 'Trading fee'",
                "adapter": "coinhako"
              }
            ],
            "fees": [
              {
                "type": "other",
                "market": "SG",
                "value": 0.6,
                "currency": "PCT",
                "label": "Trading fee",
                "asOf": "2026-12-28",
                "source": "https://help.coinhako.com/portal/en/kb/articles/coinhako-fees",
                "adapter": "coinhako",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "gemini-sg",
            "name": "Gemini Digital Payments Singapore",
            "officialLink": "https://www.gemini.com",
            "tags": [
              "MAS-licensed",
              "MPI",
              "DPT",
              "SG",
              "Global"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "ALL",
                "sourceUrl": "https://www.gemini.com/fees/activetrader-fee-schedule",
                "hint": "Gemini ActiveTrader taker fee (%) at the entry (>= $0 volume) tier",
                "adapter": "gemini-sg"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "ALL",
                "value": 1.2,
                "currency": "PCT",
                "label": "Trading fee (taker, lowest 30-day volume tier)",
                "note": "ActiveTrader taker fee at the entry tier (>= $0 volume/balance). Maker fee at the same tier is 0.6%; both fall with higher 30-day trading volume or asset balance.",
                "asOf": "2026-12-28",
                "source": "https://www.gemini.com/fees/activetrader-fee-schedule",
                "adapter": "gemini-sg",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "independent-reserve-sg",
            "name": "Independent Reserve SG",
            "officialLink": "https://www.independentreserve.com",
            "tags": [
              "MAS-licensed",
              "MPI",
              "DPT",
              "SG"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "ALL",
                "sourceUrl": "https://www.independentreserve.com/fees",
                "hint": "Independent Reserve trading fee (%) at the entry (0 volume) tier",
                "adapter": "independent-reserve-sg"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "ALL",
                "value": 0.5,
                "currency": "PCT",
                "label": "Trading fee (entry tier, 0 x 30-day volume)",
                "note": "Entry tier; discounted on a sliding scale at higher 30-day trading volume (see page).",
                "asOf": "2026-12-28",
                "source": "https://www.independentreserve.com/fees",
                "adapter": "independent-reserve-sg",
                "lastRunOk": true
              }
            ]
          },
          {
            "id": "upbit-sg",
            "name": "Upbit Singapore",
            "officialLink": "https://sg.upbit.com",
            "tags": [
              "MAS-licensed",
              "MPI",
              "DPT",
              "SG"
            ],
            "feeSpecs": [
              {
                "type": "per_trade_pct",
                "market": "ALL",
                "sourceUrl": "https://sg.upbit.com/service_center/guide",
                "hint": "Trading Fee table, SGD market row (maker/taker %, GST inclusive)",
                "adapter": "upbit-sg"
              }
            ],
            "fees": [
              {
                "type": "per_trade_pct",
                "market": "ALL",
                "value": 0.25,
                "currency": "PCT",
                "label": "Trading fee (SGD market, taker)",
                "note": "SGD market maker/taker fee, GST inclusive (both 0.25%). The USDT market is priced separately on the same guide page.",
                "asOf": "2026-12-28",
                "source": "https://sg.upbit.com/service_center/guide",
                "adapter": "upbit-sg",
                "lastRunOk": true
              }
            ]
          }
        ],
        "steps": [
          {
            "title": "Verify the exchange's current MAS licence",
            "detail": "Search the exchange's legal entity name on the MAS Financial Institutions Directory before you sign up — licences and entities can change.",
            "link": "https://eservices.mas.gov.sg/fid"
          },
          {
            "title": "Only use official apps/sites",
            "detail": "Bookmark the exchange's official URL directly; phishing sites impersonating licensed exchanges are common.",
            "link": "https://eservices.mas.gov.sg/fid"
          },
          {
            "title": "Complete identity verification (KYC)",
            "detail": "Upload NRIC/passport and proof of address as required by anti-money-laundering rules.",
            "link": "https://www.mas.gov.sg/regulation"
          },
          {
            "title": "Fund your account",
            "detail": "Deposit via PayNow, FAST transfer or the methods the exchange supports.",
            "link": "https://www.abs.org.sg/consumer-banking/pay-now"
          },
          {
            "title": "Start with a small amount you can afford to lose fully",
            "detail": "Crypto can lose most or all of its value; never invest money you need for essential expenses.",
            "link": "https://www.moneysense.gov.sg/"
          }
        ],
        "officialLink": "https://eservices.mas.gov.sg/fid"
      }
    ]
  },
  "generatedAt": "2026-12-27T22:56:04.372Z",
  "fx": {
    "USDSGD": {
      "value": 1.299,
      "asOf": "2026-12-28",
      "source": "https://eservices.mas.gov.sg/statistics/msb/exchangerates.aspx",
      "adapter": "mas-fx",
      "lastRunOk": true
    },
    "HKDSGD": {
      "value": 0.1658,
      "asOf": "2026-12-28",
      "source": "https://eservices.mas.gov.sg/statistics/msb/exchangerates.aspx",
      "adapter": "mas-fx",
      "lastRunOk": true
    }
  },
  "report": [
    {
      "adapter": "cgs-international",
      "ok": false,
      "count": 2,
      "error": "HTTP 403 Forbidden for https://itrade.cgsi.com.sg/app/help.client.services.z?cat=01&subcat=01_05"
    },
    {
      "adapter": "coinhako",
      "ok": true,
      "count": 2
    },
    {
      "adapter": "cpf-interest-rates",
      "ok": true,
      "count": 4
    },
    {
      "adapter": "dbs-digiportfolio",
      "ok": false,
      "count": 1,
      "error": "Not found: DBS digiPortfolio management fee (% p.a.)"
    },
    {
      "adapter": "dbs-unit-trusts",
      "ok": false,
      "count": 1,
      "error": "Not found: DBS online unit trust sales charge (% per transaction)"
    },
    {
      "adapter": "dbs-vickers",
      "ok": true,
      "count": 6
    },
    {
      "adapter": "dollardex",
      "ok": false,
      "count": 1,
      "error": "HTTP 403 Forbidden for https://singlife.com/en/dollardex"
    },
    {
      "adapter": "endowus",
      "ok": false,
      "count": 3,
      "error": "HTTP 403 Forbidden for https://endowus.com/pricing"
    },
    {
      "adapter": "fixed-deposit-boards",
      "ok": true,
      "count": 3
    },
    {
      "adapter": "fsmone",
      "ok": true,
      "count": 5
    },
    {
      "adapter": "gemini-sg",
      "ok": true,
      "count": 1
    },
    {
      "adapter": "independent-reserve-sg",
      "ok": true,
      "count": 1
    },
    {
      "adapter": "interactive-brokers-sg",
      "ok": true,
      "count": 6
    },
    {
      "adapter": "iras-bsd",
      "ok": true,
      "count": 6
    },
    {
      "adapter": "longbridge-sg",
      "ok": false,
      "count": 6,
      "error": "Not found: Longbridge Singapore fee card"
    },
    {
      "adapter": "mas-fx",
      "ok": true,
      "count": 2
    },
    {
      "adapter": "mas-sgs-yield",
      "ok": true,
      "count": 1
    },
    {
      "adapter": "mas-ssb-fee",
      "ok": true,
      "count": 4
    },
    {
      "adapter": "mas-ssb-yield",
      "ok": true,
      "count": 2
    },
    {
      "adapter": "mas-tbill-yield",
      "ok": true,
      "count": 1
    },
    {
      "adapter": "maybank-securities",
      "ok": false,
      "count": 6,
      "error": "Not found: Maybank Securities US Online Cash/Margin commission rate and minimum"
    },
    {
      "adapter": "moomoo-sg",
      "ok": true,
      "count": 3
    },
    {
      "adapter": "ocbc-bcip",
      "ok": true,
      "count": 2
    },
    {
      "adapter": "ocbc-roboinvest",
      "ok": true,
      "count": 1
    },
    {
      "adapter": "ocbc-securities",
      "ok": false,
      "count": 8,
      "error": "Not found: OCBC \"Online commission rates and fees\" table (SGX/US/HK columns)"
    },
    {
      "adapter": "ocbc-unit-trusts",
      "ok": true,
      "count": 1
    },
    {
      "adapter": "phillip-sbp",
      "ok": true,
      "count": 1
    },
    {
      "adapter": "poems",
      "ok": true,
      "count": 6
    },
    {
      "adapter": "posb-invest-saver",
      "ok": true,
      "count": 1
    },
    {
      "adapter": "saxo-markets-sg",
      "ok": true,
      "count": 5
    },
    {
      "adapter": "sgx-clearing-fee",
      "ok": true,
      "count": 4
    },
    {
      "adapter": "stashaway",
      "ok": true,
      "count": 1
    },
    {
      "adapter": "syfe",
      "ok": false,
      "count": 4,
      "error": "Not found: Syfe US $0 commission/platform fee confirmation"
    },
    {
      "adapter": "tiger-brokers-sg",
      "ok": true,
      "count": 10
    },
    {
      "adapter": "unit-trust-fees",
      "ok": false,
      "count": 1,
      "error": "Not found: unit trust initial sales charge range on MoneySense unit trusts guide"
    },
    {
      "adapter": "uob-gold",
      "ok": true,
      "count": 2
    },
    {
      "adapter": "uob-kay-hian",
      "ok": true,
      "count": 8
    },
    {
      "adapter": "uobam-invest",
      "ok": false,
      "count": 1,
      "error": "HTTP 404 Not Found for https://www.uobam.com.sg/uobaminvest/digital-adviser.html"
    },
    {
      "adapter": "upbit-sg",
      "ok": true,
      "count": 1
    },
    {
      "adapter": "usmart-sg",
      "ok": false,
      "count": 7,
      "error": "Not found: uSMART US Stock Fees section"
    },
    {
      "adapter": "webull-sg",
      "ok": true,
      "count": 3
    }
  ]
};
