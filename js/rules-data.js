// Written by tools/build_data.mjs from data/rules.json. Do not edit by hand.
export const RULES = {
  "version": "2026-12-30",
  "home": {
    "IN": {
      "name": "India",
      "kind": "cap",
      "summary": "An agency may charge at most Rs 30,000 plus GST. You pay it only by digital payment or bank draft, and the agency must give a receipt.",
      "law": "Emigration Rules, 1983, rule 25, as replaced on 14 December 2017",
      "quote": "No recruiting agent shall collect from the worker the service charges more than a maximum of thirty thousand rupees",
      "source": "https://emigrate.gov.in/assets/pdfs/staticdocuments/wn/Gazetted_Notification.pdf",
      "sourceName": "The Gazette of India, on eMigrate",
      "official": true,
      "checked": "24 December 2026",
      "currency": "INR",
      "cap": {
        "type": "fixed",
        "amount": 30000,
        "taxPercent": 18
      },
      "words": "Rs 30,000 plus 18% GST. An older page of the Ministry of External Affairs still says Rs 20,000.",
      "notIncluded": "Visa fee, medical check, air ticket and your stay before the flight are not part of this charge. The rule says the foreign employer pays them.",
      "cases": [
        {
          "jobs": [
            "seafarer"
          ],
          "cap": null,
          "words": "Agencies for ship crew work under other rules, which we have not read."
        }
      ],
      "licenceCheck": {
        "name": "eMigrate, Government of India",
        "url": "https://emigrate.gov.in"
      },
      "complaint": {
        "name": "Ministry of External Affairs",
        "url": "https://www.mea.gov.in/complaints-against-recruiting-agents",
        "phone": "1800 11 3090"
      }
    },
    "PH": {
      "name": "Philippines",
      "kind": "cap",
      "summary": "An agency may charge at most one month of basic salary, and only after you sign the contract. Domestic workers and ship crew pay no placement fee. The department issued newer rules in 2023. We could not open them, so ask whether anything changed.",
      "law": "2016 POEA Rules for land-based workers, section 51",
      "quote": "A placement fee may be charged against the Overseas Filipino Worker equivalent to one (1) month basic salary specified in the POEA approved contract, except for the following: a. Domestic workers; and b. Workers to be deployed to countries where the prevailing system, either by law, policy or practice do not allow, directly or indirectly, the charging and collection of recruitment/placement fee.",
      "source": "https://dmw.gov.ph/archives/poea/agency/files/Licensing_2016_POEA%20Rules_Landbased.htm",
      "sourceName": "Department of Migrant Workers",
      "official": true,
      "checked": "24 December 2026",
      "currency": "PHP",
      "cap": {
        "type": "months",
        "months": 1
      },
      "words": "One month of the basic salary in your approved contract.",
      "notIncluded": "Papers such as your passport are not part of the placement fee.",
      "cases": [
        {
          "jobs": [
            "domestic"
          ],
          "cap": {
            "type": "none"
          },
          "words": "Domestic workers pay no placement fee."
        },
        {
          "jobs": [
            "seafarer"
          ],
          "cap": {
            "type": "none"
          },
          "words": "Ship crew pay no placement fee.",
          "cited": {
            "law": "2016 POEA Rules for seafarers, section 49",
            "quote": "The POSE shall not collect any fee from their hired seafarers, unless otherwise provided by law.",
            "source": "https://dmw.gov.ph/archives/poea/laws&rules/files/2016%20Rules%20Seabased.pdf"
          }
        },
        {
          "destinations": [
            "AE",
            "SA",
            "QA",
            "OM",
            "BH",
            "GB",
            "IT",
            "KR"
          ],
          "cap": {
            "type": "ask"
          },
          "words": "The usual limit is one month of basic salary. But this rule allows no fee for countries that do not let workers be charged, and the second law below says that about this country. Ask the Department of Migrant Workers before you pay anything."
        }
      ],
      "licenceCheck": {
        "name": "Licensed agencies, Department of Migrant Workers",
        "url": "https://dmw.gov.ph/archives/v1/licensed-recruitment-agencies"
      },
      "complaint": {
        "name": "Department of Migrant Workers",
        "url": "https://dmw.gov.ph/archives/poea/air/howtoavoid.html"
      }
    },
    "NP": {
      "name": "Nepal",
      "kind": "cap",
      "summary": "Newspapers report a limit of Rs 10,000 for the Gulf countries and Malaysia, where the employer is meant to pay for the visa and the ticket. We could not open a government page with this figure.",
      "law": "Free visa and free ticket policy, 2015",
      "quote": "will take action against those charging more than Rs 10,000 as service fees",
      "source": "https://ekantipur.com/news/2026/04/04/en/governments-strict-policy-on-free-visa-and-free-ticket-action-taken-for-charges-exceeding-rs-10000-58-26.html",
      "sourceName": "Kantipur, a newspaper",
      "official": false,
      "checked": "24 December 2026",
      "currency": "NPR",
      "words": "We found no published limit for this destination.",
      "cases": [
        {
          "jobs": [
            "seafarer"
          ],
          "cap": null,
          "words": "We found no rule for ship crew."
        },
        {
          "destinations": [
            "SA",
            "QA",
            "KW",
            "BH",
            "OM",
            "AE",
            "MY"
          ],
          "cap": {
            "type": "fixed",
            "amount": 10000
          },
          "words": "Rs 10,000, as newspapers reported it in 2026. In December 2026 the cabinet approved a bill that would change who pays. It is not law yet."
        }
      ],
      "licenceCheck": {
        "name": "Department of Foreign Employment",
        "url": "https://foreignjob.dofe.gov.np/Home/RecruitmentAgency"
      },
      "complaint": {
        "name": "Complaint system, Department of Foreign Employment",
        "url": "https://ujuri.dofe.gov.np",
        "phone": "1140"
      }
    },
    "BD": {
      "name": "Bangladesh",
      "kind": "cap",
      "summary": "For Malaysia, newspapers report two figures from November 2026: Tk 154,000 for the whole cost, and up to Tk 300,000 through a private agency. We found no current figure for other countries.",
      "law": "Government announcement, 12 November 2026",
      "quote": "The government has fixed the migration cost at Tk1.54 lakh per worker for Malaysia.",
      "source": "https://www.tbsnews.net/bangladesh/govt-fixes-malaysia-migration-cost-tk154-lakh-1600751",
      "sourceName": "The Business Standard, a newspaper",
      "official": false,
      "checked": "30 December 2026",
      "currency": "BDT",
      "words": "We found no current figure for this destination. The 2013 migration law lets the government fix one, so ask the agency for the notice.",
      "cases": [
        {
          "jobs": [
            "seafarer"
          ],
          "cap": null,
          "words": "We found no rule for ship crew."
        },
        {
          "destinations": [
            "MY"
          ],
          "cap": {
            "type": "ask"
          },
          "words": "The government announced Tk 154,000 as the whole cost of going to Malaysia. Two days later a newspaper reported the minister saying private agencies should not charge more than Tk 300,000. More than Tk 300,000 is over both. Ask BMET which one holds for you before you pay.",
          "cited": {
            "law": "The minister's statement, reported 14 November 2026",
            "quote": "private recruiting agencies should not charge more than 3 lakh taka to send workers to Malaysia",
            "source": "https://www.dailywaadaa.com/bangladesh/2026/11/14/if-government-can-send-workers-for-tk-154-lakh-why-cant-private-agencies-minister-asks",
            "sourceName": "Daily Waadaa, a newspaper"
          }
        }
      ],
      "licenceCheck": {
        "name": "Recruiting agents' list, BMET",
        "url": "https://raims.oep.gov.bd/agencies"
      },
      "complaint": {
        "name": "Complaint form, BMET",
        "url": "http://ovijog.bmet.gov.bd/ComplaineForm"
      }
    },
    "LK": {
      "name": "Sri Lanka",
      "kind": "per_job",
      "summary": "The government sets the highest fee for each job order. The figure is on the order's page, and for many domestic jobs it is zero.",
      "law": "Sri Lanka Bureau of Foreign Employment Act, No. 21 of 1985, section 51",
      "quote": "The agent is not permitted to charge any fee exceeding this amount.",
      "source": "https://applications.slbfe.lk/feb/feo/jobmaxamt_view.asp?jo_index=2025J346475&aprvno=AL%2F3408%2F0001%2F25",
      "sourceName": "Sri Lanka Bureau of Foreign Employment, one job order",
      "official": true,
      "checked": "24 December 2026",
      "currency": "LKR",
      "cap": {
        "type": "per_job"
      },
      "words": "Ask for the job order number and look up its highest fee at the Bureau of Foreign Employment.",
      "cases": [
        {
          "jobs": [
            "seafarer"
          ],
          "cap": null,
          "words": "We found no rule for ship crew."
        }
      ],
      "licenceCheck": {
        "name": "Licensed agencies, Bureau of Foreign Employment",
        "url": "https://www.slbfe.lk/licensed-foreign-employment-agencies-in-sri-lanka/"
      },
      "complaint": {
        "name": "Bureau of Foreign Employment",
        "url": "https://www.slbfe.lk/complaint-management/",
        "phone": "1989, or +94 11 2 880 500 from abroad"
      }
    },
    "ID": {
      "name": "Indonesia",
      "kind": "zero",
      "summary": "The employer pays the placement costs, including the agency's service fee. Some jobs are exceptions, and then your placement agreement must list each cost.",
      "law": "KP2MI Regulation 17 of 2025, article 2(6)",
      "quote": "Komponen Biaya Penempatan sebagaimana dimaksud pada ayat (2) sampai dengan ayat (5) menjadi beban Pemberi Kerja.",
      "source": "https://jdih.bp2mi.go.id/uploads/20250908/20250908221027_889000625_PERMEN_KP2MI_Nomor_17_tahun_2025_tentang_Biaya_Penempatan_PMI.pdf",
      "sourceName": "Ministry for the Protection of Migrant Workers",
      "official": true,
      "checked": "24 December 2026",
      "quoteLanguage": "id",
      "translation": "The placement costs named in paragraphs (2) to (5) are paid by the employer.",
      "currency": "IDR",
      "cap": {
        "type": "none"
      },
      "words": "The employer pays, unless your job is one of the exceptions in article 3. If the agency says it is, ask to see that in your placement agreement.",
      "cases": [
        {
          "jobs": [
            "seafarer"
          ],
          "cap": null,
          "words": "The rule we read does not mention ship crew."
        }
      ],
      "licenceCheck": {
        "name": "Licensed companies (P3MI), SISKOP2MI",
        "url": "https://siskop2mi.bp2mi.go.id/profil/lembaga/list_lembaga/p3mi"
      },
      "complaint": {
        "name": "Ministry for the Protection of Migrant Workers",
        "url": "https://siskop2mi.bp2mi.go.id/publik/faq",
        "phone": "0800 1000, or +62 21 2924 4800 from abroad"
      }
    },
    "PK": {
      "name": "Pakistan",
      "kind": "cap",
      "summary": "An agency may charge Rs 15,000, or Rs 6,000 if you found the job yourself. The government's fee page did not open for us, so this comes from a private site.",
      "law": "Emigration Rules, 1979, rule 15",
      "quote": "A licensed overseas job agent in Pakistan may charge you Rs 15,000 in service charges, and no more.",
      "source": "https://pakera.pk/overseas-job-agent-fee-limit-pakistan/",
      "sourceName": "PakEra, a private website",
      "official": false,
      "checked": "24 December 2026",
      "currency": "PKR",
      "cap": {
        "type": "fixed",
        "amount": 15000
      },
      "words": "Rs 15,000 in service charges, or Rs 6,000 if you found the job yourself. Check it on the fee page of beoe.gov.pk.",
      "notIncluded": "Government fees, ticket, visa and medical check are separate.",
      "cases": [
        {
          "jobs": [
            "seafarer"
          ],
          "cap": null,
          "words": "We found no rule for ship crew."
        }
      ],
      "licenceCheck": {
        "name": "Bureau of Emigration and Overseas Employment",
        "url": "https://beoe.gov.pk/list-of-oeps?show=active"
      },
      "complaint": {
        "name": "Bureau of Emigration and Overseas Employment",
        "url": "https://beoe.gov.pk/complaints"
      }
    },
    "VN": {
      "name": "Vietnam",
      "kind": "cap",
      "summary": "An agency may charge at most one month of contract pay for each year of work, and three months in all. Some jobs and countries have lower limits.",
      "law": "Law 69/2020/QH14, article 23",
      "quote": "Không quá 01 tháng tiền lương của người lao động theo hợp đồng cho mỗi 12 tháng làm việc",
      "source": "https://congbaocdn.chinhphu.vn/180507251028987904/2026/9/25/470558-1790327528_v1_1790330295_signed.pdf",
      "sourceName": "Government Gazette of Vietnam",
      "official": true,
      "checked": "24 December 2026",
      "quoteLanguage": "vi",
      "translation": "Not more than one month of the worker's contract pay for each 12 months of work.",
      "currency": "VND",
      "cap": {
        "type": "months_per_year",
        "months": 1,
        "maxMonths": 3
      },
      "words": "One month of contract pay for each year of the contract, and never more than three months.",
      "notIncluded": "Training fees and a deposit are separate.",
      "cases": [
        {
          "jobs": [
            "seafarer"
          ],
          "cap": {
            "type": "months_per_year",
            "months": 1.5,
            "maxMonths": 3
          },
          "words": "For crew on sea transport ships: one and a half months of contract pay for each year of the contract, and never more than three months."
        },
        {
          "jobs": [
            "domestic"
          ],
          "destinations": [
            "SA",
            "QA",
            "KW",
            "BH",
            "OM",
            "AE",
            "MY"
          ],
          "cap": {
            "type": "ask"
          },
          "words": "The ministry sets lower limits for some jobs, and it replaced its list in 2026. We have not read the new list. Ask the Department of Overseas Labour before you pay."
        },
        {
          "destinations": [
            "JP",
            "TW",
            "KR"
          ],
          "cap": {
            "type": "ask"
          },
          "words": "The general limit is one month of contract pay for each year. The ministry sets lower limits for some jobs here. Ask the Department of Overseas Labour for the limit for your job."
        }
      ],
      "licenceCheck": {
        "name": "Department of Overseas Labour",
        "url": "https://dolab.moha.gov.vn/"
      },
      "complaint": {
        "name": "Department of Overseas Labour",
        "url": "https://dolab.moha.gov.vn/"
      }
    }
  },
  "destination": {
    "AE": {
      "name": "United Arab Emirates",
      "kind": "employer_pays",
      "summary": "The employer pays for recruitment, travel and the residency permit. Charging workers a recruitment fee is illegal.",
      "law": "Federal Decree-Law 33 of 2021, article 6(4)",
      "quote": "Charging recruitment fees to prospective employees is illegal in the UAE.",
      "source": "https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/labour-rights",
      "sourceName": "The UAE Government portal",
      "official": true,
      "checked": "24 December 2026",
      "covers": [
        "general",
        "domestic"
      ],
      "complaint": {
        "name": "Labour rights, UAE Government portal",
        "url": "https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/labour-rights"
      }
    },
    "SA": {
      "name": "Saudi Arabia",
      "kind": "employer_pays",
      "summary": "The employer pays the fees for recruitment, the residence permit and the work permit. Domestic workers come under a separate rule.",
      "law": "Labor Law, article 40",
      "quote": "The employer shall bear the fees for the recruitment of the non-Saudi worker, the residence fees, the work permit and their renewal",
      "source": "https://www.hrsd.gov.sa/en/knowledge-centre/articles/64434",
      "sourceName": "Ministry of Human Resources and Social Development",
      "official": true,
      "checked": "24 December 2026",
      "covers": [
        "general"
      ],
      "complaint": {
        "name": "Ministry of Human Resources and Social Development",
        "url": "https://www.hrsd.gov.sa/"
      }
    },
    "QA": {
      "name": "Qatar",
      "kind": "no_worker_fee",
      "summary": "A licensed recruiter in Qatar may not take any recruitment fee or cost from the worker. The labour law does not cover domestic workers or ship crew.",
      "law": "Law 14 of 2004, article 33",
      "quote": "The person who is licensed to recruit workers from abroad for others shall be prohibited from doing the following: To receive from the worker any sums representing recruitment fees or expenses or any other costs.",
      "source": "https://natlex.ilo.org/dyn/natlex2/natlex2/files/download/67387/QAT67387%20Eng.pdf",
      "sourceName": "International Labour Organization, English copy of the law",
      "official": false,
      "checked": "24 December 2026",
      "covers": [
        "general"
      ],
      "complaint": {
        "name": "Labour complaints, Hukoomi",
        "url": "https://hukoomi.gov.qa/en/services/submit-labor-complaint-via-unified-platform-for-complaints-and-whistleblowers"
      }
    },
    "KW": {
      "name": "Kuwait",
      "kind": "none_found",
      "summary": "We found no rule on agency fees for private-sector workers that we could open and quote.",
      "law": "Not found",
      "quote": "",
      "source": "https://gulfmigration.grc.net/kuwait-ministerial-decree-no-68-of-2015regarding-domestic-workers/",
      "sourceName": "Gulf Labour Markets and Migration, a research site, on domestic workers only",
      "official": false,
      "checked": "24 December 2026"
    },
    "OM": {
      "name": "Oman",
      "kind": "no_worker_fee",
      "summary": "From 1 January 2027 a recruitment office may not take any money from a worker it recruits, domestic workers included. The labour law already bars taking money from a worker in return for a job.",
      "law": "Ministerial Decision 390/2026, article 23(12) of its regulation, from 1 January 2027. Also Labour Law, Royal Decree 53/2023, article 31",
      "quote": "عدم تقاضي أي مبالغ أو رسوم مالية من العمالة المستقدمة مقابل استقدامها أو تشغيلها.",
      "quoteLanguage": "ar",
      "translation": "Not to take any money or fees from recruited workers in return for recruiting or employing them.",
      "source": "https://qanoon.om/p/2026/mol20260390/",
      "sourceName": "Qanoon.om, a private legal site",
      "official": false,
      "checked": "30 December 2026",
      "covers": [
        "general",
        "domestic"
      ],
      "complaint": {
        "name": "Ministry of Labour",
        "url": "https://www.mol.gov.om/",
        "phone": "1414"
      }
    },
    "BH": {
      "name": "Bahrain",
      "kind": "no_worker_fee",
      "summary": "Nobody may take money from a worker for a work permit, or in return for a job. We did not check how this covers domestic workers.",
      "law": "Law 19 of 2006, article 23",
      "quote": "It is prohibited for any person to receive any moneys or obtain any benefit or advantage from an employee in lieu of issuing him a work permit or in return for the employment of such an employee or his retention in his job.",
      "source": "https://www.lmra.gov.bh/files/cms/shared/file/law-no19-year2006-english.pdf",
      "sourceName": "Labour Market Regulatory Authority",
      "official": true,
      "checked": "24 December 2026",
      "covers": [
        "general"
      ],
      "complaint": {
        "name": "Labour Market Regulatory Authority",
        "url": "https://www.lmra.gov.bh/",
        "phone": "+973 17506055"
      }
    },
    "MY": {
      "name": "Malaysia",
      "kind": "none_found",
      "summary": "An agency law sets a highest fee, but the government page with the figure did not open for us, and other sources disagree.",
      "law": "Private Employment Agencies Act 1981, not read",
      "quote": "",
      "source": "https://jtksm.mohr.gov.my/en/services/private-employment-agencies",
      "sourceName": "Department of Labour, where the act is published",
      "official": true,
      "checked": "24 December 2026",
      "complaint": {
        "name": "Department of Labour",
        "url": "https://jtksm.mohr.gov.my/en/services/private-employment-agencies"
      }
    },
    "SG": {
      "name": "Singapore",
      "kind": "worker_cap",
      "summary": "A Singapore agency may take at most one month of pay for each year of work, and two months in all.",
      "law": "Employment Agencies Rules 2011",
      "quote": "no more than 1 month of a worker’s fixed-monthly salary for each year of service, capped at 2 months’ salary.",
      "source": "https://www.mom.gov.sg/faq/employment-agencies/how-will-foreign-workers-know-the-amount-that-they-are-expected-to-pay-the-singapore-ea",
      "sourceName": "Ministry of Manpower",
      "official": true,
      "checked": "24 December 2026",
      "complaint": {
        "name": "Ministry of Manpower",
        "url": "https://www.mom.gov.sg/faq/employment-agencies/how-will-foreign-workers-know-the-amount-that-they-are-expected-to-pay-the-singapore-ea",
        "phone": "+65 6438 5122"
      }
    },
    "HK": {
      "name": "Hong Kong",
      "kind": "worker_cap",
      "summary": "A Hong Kong agency may take at most 10% of your first month's wages, after it has found you the job.",
      "law": "Employment Agency Regulations",
      "quote": "the prescribed commission, which is set at 10 per cent of the latter's first-month's wages upon successful placement.",
      "source": "https://www.eaa.labour.gov.hk/en/looking.html",
      "sourceName": "Employment Agencies Administration, Labour Department",
      "official": true,
      "checked": "24 December 2026",
      "complaint": {
        "name": "Employment Agencies Administration",
        "url": "https://www.eaa.labour.gov.hk/en/looking.html",
        "phone": "+852 2115 3667"
      }
    },
    "TW": {
      "name": "Taiwan",
      "kind": "worker_cap",
      "summary": "A Taiwan broker may take a monthly service fee of at most NT$1,800 in the first year, NT$1,700 in the second and NT$1,500 in the third.",
      "law": "Ministry of Labor fee standard",
      "quote": "required to pay a maximum monthly labor brokerage service fee of NT$1,800, NT$1,700, NT$1,500, respectively.",
      "source": "https://fw.wda.gov.tw/wda-employer/home/file/2c95efb38c0d3a0f018c0f5223a40744",
      "sourceName": "Workforce Development Agency",
      "official": true,
      "checked": "24 December 2026",
      "complaint": {
        "name": "Workforce Development Agency",
        "url": "https://fw.wda.gov.tw/",
        "phone": "1955"
      }
    },
    "JP": {
      "name": "Japan",
      "kind": "none_found",
      "summary": "We found no current limit that we could open and quote. New rules start in April 2027.",
      "law": "Not found",
      "quote": "",
      "source": "https://www.chuo-u.ac.jp/english/features/2026/07/87000/",
      "sourceName": "Chuo University, an article on the coming rules",
      "official": false,
      "checked": "24 December 2026",
      "complaint": {
        "name": "Specified Skilled Worker support centre",
        "url": "https://www.ssw.go.jp/en/supportcenter/"
      }
    },
    "KR": {
      "name": "South Korea",
      "kind": "no_worker_fee",
      "summary": "For jobs under the Employment Permit System only a public employment office may select and refer workers. Private brokers are not allowed.",
      "law": "Act on the Employment of Foreign Workers, article 8(6)",
      "quote": "No person, other than an employment security office, shall intervene in the selection, referral, or any other employment of foreign workers.",
      "source": "https://elaw.klri.re.kr/eng_service/lawViewContent.do?hseq=71656",
      "sourceName": "Korea Legislation Research Institute",
      "official": true,
      "checked": "24 December 2026",
      "covers": [
        "general"
      ],
      "complaint": {
        "name": "Employment Permit System",
        "url": "https://www.eps.go.kr/eo/langMain.eo?langCD=en"
      }
    },
    "IT": {
      "name": "Italy",
      "kind": "no_worker_fee",
      "summary": "Licensed agencies may not take any payment from a worker. Union agreements can make exceptions for highly skilled jobs.",
      "law": "Legislative Decree 276 of 2003, article 11",
      "quote": "E' fatto divieto ai soggetti autorizzati o accreditati di esigere o comunque di percepire, direttamente o indirettamente, compensi dal lavoratore.",
      "source": "https://www.parlamento.it/parlam/leggi/deleghe/03276dl.htm",
      "sourceName": "Italian Parliament",
      "official": true,
      "checked": "24 December 2026",
      "quoteLanguage": "it",
      "translation": "Authorised or accredited bodies may not demand or in any way receive payment from the worker, directly or indirectly.",
      "covers": [
        "general",
        "domestic"
      ],
      "complaint": {
        "name": "National Labour Inspectorate",
        "url": "https://www.ispettorato.gov.it/"
      }
    },
    "GB": {
      "name": "United Kingdom",
      "kind": "no_worker_fee",
      "summary": "An agency may not charge a worker for finding a job. The law allows exceptions for some kinds of work.",
      "law": "Employment Agencies Act 1973, section 6(1)(a)",
      "quote": "a person carrying on an employment agency shall not request or directly or indirectly receive any fee from any person for providing services … for the purpose of finding him employment",
      "source": "https://www.legislation.gov.uk/ukpga/1973/35/section/6",
      "sourceName": "legislation.gov.uk",
      "official": true,
      "checked": "24 December 2026",
      "covers": [
        "general",
        "domestic"
      ],
      "complaint": {
        "name": "Fair Work Agency",
        "url": "https://www.gov.uk/government/publications/pay-and-work-rights-complaints"
      }
    }
  }
};
export const EXAMPLE = {
  "from": "IN",
  "to": "SA",
  "job": "general",
  "asked": 120000
};
