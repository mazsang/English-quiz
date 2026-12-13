/* 영어수업 복습 단어 데이터
   - CURRENT_WEEK: '이번 주 단어 퀴즈'의 대상이 되는 주차/카테고리 id
   - ex 안의 { } 는 정답 부분 표시입니다. (설명에서는 굵게, 빈칸 문제에서는 ___ 로 바뀝니다)
   - 영영 뜻(en)은 수업 자료의 정의를 바탕으로 정리했습니다. */

const CURRENT_WEEK = {
  id: 'w3',
  name: '이번 주 단어 (12월 2주차)',
  tag: '이번 주 집중 테스트',
  desc: '12/10(목) · 12/12(토) 이디엄·마케팅·시장조사·표현 90개',
  sub: '12/10 이디엄·마케팅 &nbsp;|&nbsp; 12/12 시장조사·설문·표현',
  cats: ['w3-idiom', 'w3-mkt', 'w3-research', 'w3-expr']
};

const CATEGORIES = [
  {
    id: 'comm',
    name: '11-26 커뮤니케이션 단어',
    tag: '11/26 커뮤니케이션',
    desc: '형용사 19 · 동사 7 · 동사+명사 조합 4'
  },
  {
    id: 'idiom',
    name: '11-26 이디엄 10선',
    tag: '11/26 이디엄',
    desc: 'put it in a nutshell 등 10개'
  },
  {
    id: 'biz',
    name: '11-28 비교·비즈니스 표현',
    tag: '11/28 비교·비즈니스',
    desc: '비교 강도 표현 · 비즈니스 어휘 · 담담 표현'
  },
  {
    id: 'w2-trend',
    name: '12-03·12-05 변화·추세 어휘',
    tag: '12/3·12/5 변화·추세',
    desc: '상승·하락·보합·등락 34개 — skyrocket · plummet · plateau'
  },
  {
    id: 'w2-biz',
    name: '12-05 예측·가능성·회사 어휘',
    tag: '12/5 예측·가능성',
    desc: 'projection · bound to · pitch 등 37개'
  },
  {
    id: 'w2-market',
    name: '12-03 국제시장·공급망',
    tag: '12/3 국제시장',
    desc: '시장 진입·철수 동사와 유통 단계 29개'
  },
  {
    id: 'w2-world',
    name: '12-05 2교시 사라진 기술·미래',
    tag: '12/5 사라진 기술·미래',
    desc: 'obsolete 기술 · 큰 수 · 정치·법 · 학습법 38개'
  },
  {
    id: 'w3-idiom',
    name: '12-10 비즈니스 이디엄 10선',
    tag: '12/10 비즈니스 이디엄',
    desc: 'a foot in the door · ballpark figure · by the book 등 10개'
  },
  {
    id: 'w3-mkt',
    name: '12-10 마케팅·비즈니스 어휘',
    tag: '12/10 마케팅·어휘',
    desc: 'downturn · offset · brand loyalty 등 17개'
  },
  {
    id: 'w3-research',
    name: '12-12 시장조사·설문 어휘',
    tag: '12/12 시장조사·설문',
    desc: 'quantitative·qualitative · 조사 방법 7 · 설문 보기 9 — 29개'
  },
  {
    id: 'w3-expr',
    name: '12-12 어휘·표현 확장',
    tag: '12/12 어휘·표현',
    desc: 'bracket · spectrum · 공손한 질문·의견 표현 — 34개'
  }
];

const WORDS = [
  /* ─────────── 11/26 커뮤니케이션: 형용사 19 ─────────── */
  {
    id: 'articulate', cat: 'comm', t: 'articulate', pr: '/ɑːrˈtɪkjələt/',
    ko: '생각을 또렷하게 말로 잘 표현하는',
    en: 'able to express thoughts and ideas clearly in words',
    ex: 'She is {articulate}: she can explain an idea so that everyone follows it.'
  },
  {
    id: 'coherent', cat: 'comm', t: 'coherent', pr: '/koʊˈhɪrənt/',
    ko: '앞뒤가 맞고 흐름이 매끄러운',
    en: 'clear, well organized and easy to follow from one idea to the next',
    ex: 'His presentation was {coherent} from the first slide to the last.'
  },
  {
    id: 'eloquent', cat: 'comm', t: 'eloquent', pr: '/ˈeləkwənt/',
    ko: '어휘를 능숙하고 설득력 있게 구사하는',
    en: 'able to speak or write in a fluent and persuasive way that moves people',
    ex: 'She gave an {eloquent} speech about the value of education.'
  },
  {
    id: 'fluent', cat: 'comm', t: 'fluent', pr: '/ˈfluːənt/',
    ko: '높은 수준으로 유창하게 구사하는',
    en: 'able to speak a language easily, smoothly and at a natural speed',
    ex: 'He is {fluent} in three languages.'
  },
  {
    id: 'focused', cat: 'comm', t: 'focused', pr: '/ˈfoʊkəst/',
    ko: '핵심에 집중해 조리 있게 답하는',
    en: 'paying attention to the most important point and answering without getting distracted',
    ex: 'She stayed {focused} on the main question during the interview.'
  },
  {
    id: 'persuasive', cat: 'comm', t: 'persuasive', pr: '/pərˈsweɪsɪv/',
    ko: '남을 설득하는',
    en: 'good at convincing other people to agree with you',
    ex: 'Her argument was simple and highly {persuasive}.'
  },
  {
    id: 'responsive', cat: 'comm', t: 'responsive', pr: '/rɪˈspɑːnsɪv/',
    ko: '반응이 빠르고 호응하는',
    en: 'reacting quickly and in a positive way to what someone says or asks',
    ex: 'The team was {responsive} to every question from the audience.'
  },
  {
    id: 'sensitive', cat: 'comm', t: 'sensitive', pr: '/ˈsensətɪv/',
    ko: '민감한, 배려 깊은',
    en: 'aware of how other people feel and careful not to hurt them',
    ex: 'She is {sensitive} to how new colleagues feel in their first week.'
  },
  {
    id: 'succinct', cat: 'comm', t: 'succinct', pr: '/səkˈsɪŋkt/',
    ko: '간결한 — 짧지만 핵심을 담은',
    en: 'saying a lot in a short and clear way, with few words',
    ex: 'His {succinct} summary covered everything in three sentences.'
  },
  {
    id: 'concise', cat: 'comm', t: 'concise', pr: '/kənˈsaɪs/',
    ko: '간결하고 군더더기 없는',
    en: 'short and clear, with no unnecessary words',
    ex: 'Please be {concise}; we do not have much time.'
  },
  {
    id: 'nuanced', cat: 'comm', t: 'nuanced', pr: '/ˈnuːɑːnst/',
    ko: '미묘한 차이를 담은, 섬세한',
    en: 'showing small but important differences in meaning or feeling',
    ex: 'She has a {nuanced} view of the problem: it is not simply right or wrong.'
  },
  {
    id: 'hesitant', cat: 'comm', t: 'hesitant', pr: '/ˈhezɪtənt/',
    ko: '머뭇거리는, 망설이는',
    en: 'slow to speak or act because you are not sure',
    ex: 'He was {hesitant} to answer, as if he was not sure of the facts.'
  },
  {
    id: 'inhibited', cat: 'comm', t: 'inhibited', pr: '/ɪnˈhɪbɪtɪd/',
    ko: '제약 때문에 자유롭게 말하지 못하는',
    en: 'not able to speak or act freely because a situation holds you back',
    ex: 'In the formal meeting she felt {inhibited} and said very little.'
  },
  {
    id: 'incoherent', cat: 'comm', t: 'incoherent', pr: '/ˌɪnkoʊˈhɪrənt/',
    ko: '앞뒤가 안 맞고 혼란스러운',
    en: 'not clear and not organized, so it is hard to follow',
    ex: 'He was so tired that his explanation came out {incoherent}.'
  },
  {
    id: 'rambling', cat: 'comm', t: 'rambling', pr: '/ˈræmblɪŋ/',
    ko: '요점 없이 장황하게 말하는',
    en: 'talking or writing in a long, confused way that jumps from one point to another',
    ex: 'His {rambling} answer lasted five minutes and never reached the point.'
  },
  {
    id: 'reluctant', cat: 'comm', t: 'reluctant', pr: '/rɪˈlʌktənt/',
    ko: '~하기를 꺼리는',
    en: 'not willing to do something and therefore slow to do it',
    ex: 'She was {reluctant} to speak in front of the whole group.'
  },
  {
    id: 'extrovert', cat: 'comm', t: 'extrovert', pr: '/ˈekstrəvɜːrt/',
    ko: '외향적인 사람',
    en: 'a person who is outgoing and enjoys being with other people',
    ex: 'As an {extrovert}, he enjoys meeting new people at events.'
  },
  {
    id: 'introvert', cat: 'comm', t: 'introvert', pr: '/ˈɪntrəvɜːrt/',
    ko: '내향적인 사람',
    en: 'a person who is quiet and prefers small groups or time alone',
    ex: 'As an {introvert}, she prepares carefully before she speaks.'
  },
  {
    id: 'reserved', cat: 'comm', t: 'reserved', pr: '/rɪˈzɜːrvd/',
    ko: '말수 적고 내성적인',
    en: 'quiet and careful about showing feelings or opinions',
    ex: 'He is {reserved} in meetings but writes very clearly.'
  },

  /* ─────────── 11/26 커뮤니케이션: 동사 7 ─────────── */
  {
    id: 'digress', cat: 'comm', t: 'digress', pr: '/daɪˈɡres/',
    ko: '(본론에서) 벗어나다',
    en: 'to move away from the main subject while speaking or writing',
    ex: 'Let me not {digress}; back to the main point.'
  },
  {
    id: 'interrupt', cat: 'comm', t: 'interrupt', pr: '/ˌɪntəˈrʌpt/',
    ko: '끼어들다, 방해하다',
    en: 'to stop someone while they are speaking or doing something',
    ex: 'Sorry to {interrupt}, but we need your decision now.'
  },
  {
    id: 'explain', cat: 'comm', t: 'explain', pr: '/ɪkˈspleɪn/',
    ko: '설명하다',
    en: 'to make something clear by describing it in more detail',
    ex: 'Could you {explain} the process in a few steps?'
  },
  {
    id: 'engage', cat: 'comm', t: 'engage', pr: '/ɪnˈɡeɪdʒ/',
    ko: '대화에 끌어들이다, 몰입시키다',
    en: 'to get someone interested and involved in a conversation or activity',
    ex: 'Good teachers {engage} every student in the discussion.'
  },
  {
    id: 'clarify', cat: 'comm', t: 'clarify', pr: '/ˈklærəfaɪ/',
    ko: '명확히 하다',
    en: 'to make something easier to understand by explaining it',
    ex: 'Let me {clarify} one point before we move on.'
  },
  {
    id: 'ramble', cat: 'comm', t: 'ramble', pr: '/ˈræmbl/',
    ko: '장황하게 말하다',
    en: 'to talk for a long time in a confused way without a clear point',
    ex: 'He {rambles} when he is nervous.'
  },
  {
    id: 'mumble', cat: 'comm', t: 'mumble', pr: '/ˈmʌmbl/',
    ko: '또렷하지 않게 중얼거리다',
    en: 'to speak quietly and unclearly so that words are hard to hear',
    ex: 'Please do not {mumble}; speak so the whole room can hear.'
  },

  /* ─────────── 11/26 커뮤니케이션: 동사+명사 조합 4 ─────────── */
  {
    id: 'waste', cat: 'comm', t: 'waste (time / resources)',
    ko: '(시간·자원을) 낭비하다',
    en: 'to use time, money or effort on something without getting value from it',
    ex: 'Long meetings without an agenda {waste} everyone’s time.'
  },
  {
    id: 'face', cat: 'comm', t: 'face (problems / difficulties)',
    ko: '(문제·어려움에) 직면하다',
    en: 'to have to deal with a problem or difficult situation',
    ex: 'The project is {facing} some difficulties with the schedule.'
  },
  {
    id: 'duplicate', cat: 'comm', t: 'duplicate (work / efforts)',
    ko: '같은 일을 두 번 하다, 중복시키다',
    en: 'to do the same thing twice, or to make an exact copy',
    ex: 'Two teams did the same task, so we {duplicated} the work.'
  },
  {
    id: 'allocate', cat: 'comm', t: 'allocate (time / resources / tasks)',
    ko: '(시간·자원·업무를) 배분하다',
    en: 'to give out time, money or work for a particular purpose',
    ex: 'We {allocated} two hours for questions and answers.'
  },

  /* ─────────── 11/26 이디엄 10선 ─────────── */
  {
    id: 'nutshell', cat: 'idiom', t: 'put it in a nutshell',
    ko: '핵심만 짧게 요약하다',
    en: 'to explain or summarize something in very few words, giving only the most important point',
    ex: 'We have five minutes, so let me {put it in a nutshell}: the plan works, but it needs more time.'
  },
  {
    id: 'to-the-point', cat: 'idiom', t: 'get (straight) to the point',
    ko: '빙빙 돌리지 않고 본론으로 들어가다',
    en: 'to begin with the most important part of what you want to say, without wasting time on background',
    ex: 'I will {get straight to the point}: the deadline has moved to Friday.'
  },
  {
    id: 'grapevine', cat: 'idiom', t: 'hear (something) on the grapevine',
    ko: '소문으로 듣다',
    en: 'to learn about something through other people’s talk or rumors, not from an official announcement',
    ex: 'I {heard on the grapevine} that the store on the corner is closing.'
  },
  {
    id: 'in-the-picture', cat: 'idiom', t: 'put someone in the picture',
    ko: '상황을 설명해 이해시키다',
    en: 'to give someone the information they need in order to understand a situation',
    ex: 'You were away all week, so let me {put you in the picture}.'
  },
  {
    id: 'wrong-end', cat: 'idiom', t: 'get the wrong end of the stick',
    ko: '완전히 잘못 이해하다',
    en: 'to completely misunderstand a situation or what someone is saying',
    ex: 'Sorry, I {got the wrong end of the stick} — I thought you were moving abroad.'
  },
  {
    id: 'same-page', cat: 'idiom', t: 'be on the same page',
    ko: '같은 생각·인식에 있다',
    en: 'to have the same understanding of a plan or situation and agree about it',
    ex: 'Let us make sure we are {on the same page} before we talk to the client.'
  },
  {
    id: 'head-or-tail', cat: 'idiom', t: 'can’t make head(s) or tail(s) of it',
    ko: '도무지 이해할 수 없다',
    en: 'to be completely unable to understand something because it makes no sense',
    ex: 'I {can’t make head or tail of} these instructions.'
  },
  {
    id: 'cross-purposes', cat: 'idiom', t: 'talk at cross purposes',
    ko: '서로 다른 얘기를 하며 오해하다',
    en: 'to talk about the same subject while each person means something different, so neither realizes they disagree',
    ex: 'We were {talking at cross purposes} for ten minutes — he meant the blue one, I meant the red one.'
  },
  {
    id: 'bush', cat: 'idiom', t: 'beat about / around the bush',
    ko: '핵심을 피해 빙빙 돌려 말하다',
    en: 'to avoid talking about the main or difficult point and keep talking about unimportant things',
    ex: 'Do not {beat around the bush} — just tell me whether you are coming.'
  },
  {
    id: 'wavelength', cat: 'idiom', t: 'be on the same wavelength',
    ko: '생각이 잘 통하다',
    en: 'to think in a similar way and understand each other easily, so you agree without much explanation',
    ex: 'We have been friends for years, and we are {on the same wavelength} about almost everything.'
  },

  /* ─────────── 11/28 비교·비즈니스 표현 ─────────── */
  {
    id: 'good-deal', cat: 'biz', t: 'a good deal + 비교급',
    ko: '(비교급 앞에서) 훨씬',
    en: 'used before a comparative word to mean much or a lot',
    ex: 'Their prices are {a good deal} lower than ours.'
  },
  {
    id: 'undercut', cat: 'biz', t: 'undercut',
    ko: '경쟁사보다 낮은 가격으로 시장을 빼앗다',
    en: 'to sell at a lower price, sometimes even at a loss, to gain an advantage over competitors',
    ex: 'They {undercut} our prices, but their service is poor.'
  },
  {
    id: 'when-it-comes-to', cat: 'biz', t: 'when it comes to + 명사',
    ko: '~에 관해서라면',
    en: 'used to introduce the particular subject you are talking about',
    ex: '{When it comes to} customer service, this shop is hard to beat.'
  },
  {
    id: 'in-terms-of', cat: 'biz', t: 'in terms of + 명사',
    ko: '~의 측면에서, ~ 기준으로',
    en: 'used to show the standard or measure you are comparing by',
    ex: '{In terms of} price, the two products are almost the same.'
  },
  {
    id: 'as-far-as', cat: 'biz', t: 'as far as ~ is concerned / goes',
    ko: '~에 관해서는 (단수 is concerned, 복수 goes)',
    en: 'used to say what your statement is about, or to limit it to one subject',
    ex: 'As far as the schedule {is concerned}, we are still working out the details.'
  },
  {
    id: 'superior-to', cat: 'biz', t: 'superior to',
    ko: '~보다 우수한',
    en: 'better in quality than someone or something else (followed by to, not than)',
    ex: 'This camera is {superior to} the older model.'
  },
  {
    id: 'cut-above', cat: 'biz', t: 'a cut above',
    ko: '한 급 위, 남보다 나은',
    en: 'clearly better than other things of the same kind',
    ex: 'The service here is {a cut above} the rest.'
  },
  {
    id: 'first-rate', cat: 'biz', t: 'first-rate',
    ko: '일류의, 최고급의 (명사 앞 형용사)',
    en: 'of the best quality; excellent, used as an adjective before a noun',
    ex: 'We had dinner at a {first-rate} restaurant.'
  },
  {
    id: 'way-ahead', cat: 'biz', t: 'way ahead of',
    ko: '훨씬 앞서 있는',
    en: 'much further ahead or much better than others, by a large amount',
    ex: 'They are {way ahead of} us in battery technology.'
  },
  {
    id: 'top-notch', cat: 'biz', t: 'top notch',
    ko: '최고 등급의 (top-notch)',
    en: 'of the highest standard; excellent',
    ex: 'The hotel was {top notch} in every way.'
  },
  {
    id: 'top-shelf', cat: 'biz', t: 'top shelf',
    ko: '최고급의 (주로 술·제품)',
    en: 'of the highest quality, usually said of drinks and products',
    ex: 'He opened a {top-shelf} whiskey for the celebration.'
  },
  {
    id: 'unequaled', cat: 'biz', t: 'unequaled',
    ko: '비길 데 없는',
    en: 'better than everyone or everything else; without equal, often followed by in',
    ex: 'The airline is {unequaled} in service.'
  },
  {
    id: 'second-to-none', cat: 'biz', t: 'second to none',
    ko: '둘도 없다, 1등 (반어: 최악)',
    en: 'as good as the best, better than all others; also used in reverse to mean the worst',
    ex: 'Our customer service is {second to none}.'
  },
  {
    id: 'inferior', cat: 'biz', t: 'inferior',
    ko: '열등한, 더 떨어지는',
    en: 'lower in quality or standard than something else',
    ex: 'It is cheaper, but the materials are {inferior}.'
  },
  {
    id: 'cant-be-beaten', cat: 'biz', t: 'can’t be beaten',
    ko: '이길 수 없다, 최고다',
    en: 'cannot be improved on; the best possible',
    ex: 'For this price, the laptop {can’t be beaten}.'
  },
  {
    id: 'exceptional', cat: 'biz', t: 'exceptional',
    ko: '매우 뛰어난, 이례적으로 좋은',
    en: 'extremely good, much better than usual',
    ex: 'They made a mistake, but their after-service was {exceptional}.'
  },
  {
    id: 'guaranteed-satisfaction', cat: 'biz', t: 'guaranteed satisfaction',
    ko: '만족 보장',
    en: 'a promise that the customer will be happy with the product or service',
    ex: 'Every repair is covered by {guaranteed satisfaction}.'
  },
  {
    id: 'customer-retention', cat: 'biz', t: 'customer retention',
    ko: '고객 유지(율)',
    en: 'keeping existing customers and making them come back',
    ex: 'Good after-service is the best way to improve {customer retention}.'
  },
  {
    id: 'flexibility', cat: 'biz', t: 'flexibility',
    ko: '유연성, 대응력',
    en: 'the ability to change or adapt easily when a situation changes',
    ex: 'The plan gives us {flexibility} if the schedule moves.'
  },
  {
    id: 'eroded', cat: 'biz', t: 'eroded',
    ko: '잠식된, 조금씩 약해진',
    en: 'gradually reduced or weakened over time',
    ex: 'Their early advantage has {eroded} in the last two years.'
  },
  {
    id: 'red-blue-ocean', cat: 'biz', t: 'red ocean / blue ocean',
    ko: '경쟁 치열한 시장 / 미개척 시장',
    en: 'a red ocean is crowded with fierce price competition; a blue ocean is an untapped market with little competition',
    ex: 'The market is no longer a blue ocean; it has become a {red ocean}.'
  },
  {
    id: 'register', cat: 'biz', t: 'register',
    ko: '말의 격, 어조',
    en: 'the level of language used in a situation, such as formal or informal',
    ex: 'Business words have a different {register} from everyday conversation.'
  },
  {
    id: 'high-touch', cat: 'biz', t: 'high-touch, instructor-led',
    ko: '대면·강사 진행형',
    en: 'taught in person by a human instructor, with direct interaction',
    ex: 'Staff preferred {high-touch, instructor-led} training to an app.'
  },
  {
    id: 'physical-footprint', cat: 'biz', t: 'physical footprint',
    ko: '물리적 거점 (지점·매장)',
    en: 'the physical space a company occupies, such as offices, stores or devices',
    ex: 'The company is shrinking its {physical footprint} and moving online.'
  },
  {
    id: 'subsidiaries', cat: 'biz', t: 'subsidiaries',
    ko: '계열사',
    en: 'companies that are owned or controlled by a larger parent company',
    ex: 'The group has more than twenty {subsidiaries} around the world.'
  },
  {
    id: 'reinsurance', cat: 'biz', t: 'reinsurance',
    ko: '재보험',
    en: 'insurance bought by an insurance company to share its risk with another company',
    ex: 'The insurer bought {reinsurance} to cover very large losses.'
  },
  {
    id: 'ownership', cat: 'biz', t: 'ownership',
    ko: '지분, 소유(권)',
    en: 'the fact of owning something, or the share of a company that you own',
    ex: 'They kept full {ownership} of the company.'
  },
  {
    id: 'm-and-a', cat: 'biz', t: 'M&A',
    ko: '인수합병',
    en: 'mergers and acquisitions; the business of buying and joining companies',
    ex: 'Buying a company abroad was their first big {M&A} deal.'
  },
  {
    id: 'refinement', cat: 'biz', t: 'refinement',
    ko: '마감·완성도',
    en: 'small improvements that make a product feel finished and high quality',
    ex: 'The phone works well, but the {refinement} of the finish is not there yet.'
  },
  {
    id: 'snob', cat: 'biz', t: 'snob',
    ko: '잘난 척하는 사람 / 특정 취향에 까다로운 사람',
    en: 'a person who thinks they are better than others; in compounds, someone very particular about one thing',
    ex: 'I am not a coffee {snob}, but I do not like this brand.'
  },
  {
    id: 'vicarious', cat: 'biz', t: 'vicarious',
    ko: '대리 만족의, 남을 통해 느끼는',
    en: 'experienced through another person rather than directly',
    ex: 'She lives {vicariously} through her daughter’s travels.'
  },
  {
    id: 'vicarious-liability', cat: 'biz', t: 'vicarious liability',
    ko: '사용자 책임 (직원 행위에 대한 고용주 책임)',
    en: 'legal responsibility of an employer for damage or injury caused by an employee',
    ex: 'The company accepted {vicarious liability} for its driver’s mistake.'
  },
  {
    id: 'quirky', cat: 'biz', t: 'quirky',
    ko: '기묘하고 개성 있는',
    en: 'strange in an interesting or attractive way',
    ex: 'The hotel has {quirky} rooms with unusual furniture.'
  },
  {
    id: 'obnoxious', cat: 'biz', t: 'obnoxious',
    ko: '불쾌한, 무례한',
    en: 'very unpleasant and rude',
    ex: 'His behavior at the meeting was {obnoxious}.'
  },
  {
    id: 'cheap-as-dirt', cat: 'biz', t: 'cheap as dirt',
    ko: '아주 싸다',
    en: 'extremely cheap',
    ex: 'The tablet is {cheap as dirt}, but it does the job.'
  },
  {
    id: 'out-of-picture', cat: 'biz', t: 'out of the picture',
    ko: '판에서 사라진, 더 이상 관련 없는',
    en: 'no longer involved, or no longer competing in a market',
    ex: 'That brand is {out of the picture} in this market.'
  },
  {
    id: 'make-the-cut', cat: 'biz', t: 'didn’t make the cut',
    ko: '선발되지 못하다',
    en: 'was not good enough to be chosen from a group',
    ex: 'Only the top ten models were chosen; ours {didn’t make the cut}.'
  },
  {
    id: 'waiting-list', cat: 'biz', t: 'a waiting list',
    ko: '대기 명단',
    en: 'a list of people waiting for something that is not yet available',
    ex: 'New buyers are on {a waiting list} for three to six months.'
  },
  {
    id: 'come-out-on-top', cat: 'biz', t: 'come out on top',
    ko: '결국 1등으로 남다',
    en: 'to end in first place; to win in the end',
    ex: 'In that competition, they always seem to {come out on top}.'
  },
  {
    id: 'a-bundle', cat: 'biz', t: 'a bundle',
    ko: '결합상품',
    en: 'a set of products or services sold together at one price',
    ex: 'The package is {a bundle} of internet and TV.'
  },
  {
    id: 'ecosystem', cat: 'biz', t: 'ecosystem',
    ko: '생태계 (연결된 제품·서비스 묶음)',
    en: 'a group of connected products and services that work well together',
    ex: 'Once you buy one device, you join their {ecosystem}.'
  },
  {
    id: 'funnel', cat: 'biz', t: 'funnel (someone into)',
    ko: '(한쪽으로) 몰아넣다',
    en: 'to guide someone steadily toward one choice, leaving fewer options',
    ex: 'The app {funnels} you into a single payment option.'
  },
  {
    id: 'run-across', cat: 'biz', t: 'run across',
    ko: '우연히 마주치다',
    en: 'to meet or find something by chance',
    ex: 'I do not {run across} that brand very often.'
  },
  {
    id: 'refreshments', cat: 'biz', t: 'refreshments',
    ko: '다과',
    en: 'light food and drinks served at a meeting or event',
    ex: '{Refreshments} were served after the presentation.'
  },
  {
    id: 'liaison-officer', cat: 'biz', t: 'community liaison officer',
    ko: '지역사회 연락 담당',
    en: 'a person whose job is to connect an organization with the local community',
    ex: 'She works as a {community liaison officer} for a housing association.'
  },
  {
    id: 'good-alternative', cat: 'biz', t: 'a good alternative',
    ko: '좋은 대안',
    en: 'another option that is good enough to replace the first choice',
    ex: 'This app is {a good alternative} to the expensive one.'
  },

  /* ─────────── 12/3 · 12/5 변화·추세 (w2-trend) ─────────── */
  {
    id: 'adjust', cat: 'w2-trend', t: 'adjust (to)',
    ko: '작은 부분을 의도적으로 조정하다',
    en: 'to change something slightly, or change your behaviour a little, so that it works better in a new situation',
    ex: 'It took me a few weeks to {adjust to} my new team.'
  },
  {
    id: 'adapt', cat: 'w2-trend', t: 'adapt (to)',
    ko: '크게 바뀐 상황에 적응하다',
    en: 'to change your behaviour or ideas to suit a new situation, especially a big change',
    ex: 'The whole team had to {adapt to} the new system.'
  },
  {
    id: 'gradual', cat: 'w2-trend', t: 'gradual / gradually',
    ko: '점진적인, 완만한',
    en: 'happening slowly over a period of time, in small steps',
    ex: 'There has been a {gradual} increase in the cost of living.'
  },
  {
    id: 'modest', cat: 'w2-trend', t: 'modest',
    ko: '(숫자가) 크지 않은, 낮게 잡은',
    en: '(of an amount) small, low or conservative; not large',
    ex: 'Our sales experienced a {modest} increase last quarter.'
  },
  {
    id: 'drastically', cat: 'w2-trend', t: 'drastically',
    ko: '급격하게, 대폭',
    en: 'suddenly and by a very large amount',
    ex: 'Production went down {drastically} because of the union problems.'
  },
  {
    id: 'skyrocket', cat: 'w2-trend', t: 'skyrocket',
    ko: '폭등하다',
    en: 'to increase very quickly and by a very large amount',
    ex: 'Our sales have {skyrocketed} since the new product launch.'
  },
  {
    id: 'soar', cat: 'w2-trend', t: 'soar',
    ko: '높이 치솟다',
    en: 'to rise quickly to a high level, like an eagle flying high',
    ex: 'Sales are {soaring} after the price cut.'
  },
  {
    id: 'slide', cat: 'w2-trend', t: 'slide',
    ko: '여러 기간째 계속 내려가다',
    en: 'to go down gradually over a period of time',
    ex: 'New home sales {slid} for the third straight quarter.'
  },
  {
    id: 'plummet', cat: 'w2-trend', t: 'plummet',
    ko: '곤두박질치다, 급락하다',
    en: 'to fall very steeply and suddenly',
    ex: 'Customer inquiries {plummeted} for a week.'
  },
  {
    id: 'plunge', cat: 'w2-trend', t: 'plunge',
    ko: '급락하다',
    en: 'to fall suddenly and by a large amount (almost the same as plummet)',
    ex: 'Our sales {plunged} last quarter.'
  },
  {
    id: 'nose-dive', cat: 'w2-trend', t: 'nose-dive',
    ko: '수직으로 곤두박질치다',
    en: 'to drop very suddenly and quickly',
    ex: 'Profits {nose-dived} after the recall.'
  },
  {
    id: 'tank', cat: 'w2-trend', t: 'tank',
    ko: '(구어) 값이 뚝 떨어지다, 실패하다',
    en: 'to fall sharply in value, or to fail (informal; from boxing “to take a dive”)',
    ex: 'Did you hear that the Nvidia stock just {tanked}?'
  },
  {
    id: 'fall-off-a-cliff', cat: 'w2-trend', t: 'fall off a cliff',
    ko: '절벽에서 떨어지듯 폭락하다',
    en: 'to drop suddenly and severely (informal)',
    ex: 'After the recall, sales {fell off a cliff}.'
  },
  {
    id: 'go-through-the-roof', cat: 'w2-trend', t: 'go through the roof',
    ko: '폭등하다 / 화가 머리끝까지 나다',
    en: 'to increase to a very high level; also, of a person, to become very angry',
    ex: 'The price of apples {went through the roof} last year.'
  },
  {
    id: 'flat', cat: 'w2-trend', t: 'flat',
    ko: '오르지도 내리지도 않는',
    en: 'not increasing and not decreasing',
    ex: 'Our sales were {flat} last month.'
  },
  {
    id: 'flatten-out', cat: 'w2-trend', t: 'flatten out',
    ko: '오르내리다 평평해지다',
    en: 'to stop rising or falling and stay at the same level',
    ex: 'Our sales {flattened out} in January and February.'
  },
  {
    id: 'plateau', cat: 'w2-trend', t: 'plateau',
    ko: '정체기에 들어가다, 평평해지다',
    en: 'to stop growing or falling and stay at the same level; a period of little or no change',
    ex: 'Growth has {plateaued} since the summer.'
  },
  {
    id: 'level-off', cat: 'w2-trend', t: 'level off',
    ko: '수평을 이루며 멈추다',
    en: 'to stop going up or down and become steady, especially after a rise or fall',
    ex: 'Prices {leveled off} for two weeks after the rush.'
  },
  {
    id: 'stabilize', cat: 'w2-trend', t: 'stabilize',
    ko: '안정되다',
    en: 'to become firm and stop changing',
    ex: 'Prices have {stabilized} since the spring.'
  },
  {
    id: 'fluctuate', cat: 'w2-trend', t: 'fluctuate',
    ko: '오르내림을 반복하다',
    en: 'to change frequently in level or amount',
    ex: 'Prices have {fluctuated} widely this year.'
  },
  {
    id: 'fluctuation', cat: 'w2-trend', t: 'fluctuation',
    ko: '등락, 변동',
    en: 'a change in level or amount, often going up and down',
    ex: 'There has been a wild {fluctuation} in prices.'
  },
  {
    id: 'volatile', cat: 'w2-trend', t: 'volatile',
    ko: '예측 불가하게 요동치는',
    en: 'changing suddenly and often, in a way that is hard to predict',
    ex: 'The stock market has been {volatile} all year.'
  },
  {
    id: 'peak', cat: 'w2-trend', t: 'peak',
    ko: '정점을 찍다',
    en: 'to reach the highest point or level',
    ex: 'Our sales {peaked at} $200 million last quarter.'
  },
  {
    id: 'bottom-out', cat: 'w2-trend', t: 'bottom out',
    ko: '바닥을 찍고 하락이 멈추다',
    en: 'to reach the lowest point and stop falling',
    ex: 'Customer inquiries {bottomed out at} 2,400.'
  },
  {
    id: 'turn-around', cat: 'w2-trend', t: 'turn (things) around',
    ko: '나쁜 흐름을 반전시키다',
    en: 'to reverse a negative trend and make it positive',
    ex: 'The unit was losing market share, but we {turned it around} in a year.'
  },
  {
    id: 'turn-for-the-worse', cat: 'w2-trend', t: 'take a turn for the worse',
    ko: '더 나빠지다',
    en: 'to become worse, used of health, markets or situations',
    ex: 'The market has {taken a turn for the worse} this month.'
  },
  {
    id: 'stiff-competition', cat: 'w2-trend', t: 'stiff competition',
    ko: '치열한 경쟁',
    en: 'very strong and difficult competition',
    ex: 'There is {stiff competition} in the auto insurance market.'
  },
  {
    id: 'tight-market', cat: 'w2-trend', t: 'a tight market',
    ko: '경쟁이 빡빡한 시장',
    en: 'a market where competition is stiff and conditions are hard',
    ex: 'It is a {tight market}, so nobody is raising prices.'
  },
  {
    id: 'slow', cat: 'w2-trend', t: 'slow',
    ko: '(장사가) 한산한, 평소만 못한',
    en: 'not busy; less active than usual',
    ex: 'The Midwest is very {slow} right now.'
  },
  {
    id: 'pick-up', cat: 'w2-trend', t: 'pick up',
    ko: '(경기가) 살아나다',
    en: 'to improve; to become more active',
    ex: 'If things {pick up} sooner, we might see an increase of 1 or 2%.'
  },
  {
    id: 'hold-up', cat: 'w2-trend', t: 'hold up',
    ko: '버티다, 유지되다 (지연·지탱 뜻도 있음)',
    en: 'to remain steady or survive under pressure; also to delay something, or to support something',
    ex: 'Our customers are {holding up} well under these conditions.'
  },
  {
    id: 'break-even', cat: 'w2-trend', t: 'break even',
    ko: '본전치기 하다, 손익분기점에 이르다',
    en: 'to make neither a profit nor a loss',
    ex: 'We are hoping to {break even} by the end of the year.'
  },
  {
    id: 'scenario', cat: 'w2-trend', t: 'worst-case scenario',
    ko: '최악 시나리오 (반대는 best-case scenario)',
    en: 'the least favourable situation you can imagine; the opposite is the best-case scenario',
    ex: 'In the {worst-case scenario}, sales fall by 2% next year.'
  },
  {
    id: 'on-impulse', cat: 'w2-trend', t: 'on impulse',
    ko: '충동적으로',
    en: 'without planning; because of a sudden feeling at that moment',
    ex: 'I often buy a cookie {on impulse} at the checkout.'
  },

  /* ─────────── 12/5 예측·가능성·회사 어휘 (w2-biz) ─────────── */
  {
    id: 'projection', cat: 'w2-biz', t: 'projection',
    ko: '미래 실적 추정치',
    en: 'an estimate of future performance, usually revenue and profit',
    ex: 'My coworker makes a {projection} for next year’s business plan.'
  },
  {
    id: 'forecast', cat: 'w2-biz', t: 'forecast',
    ko: '예측, 전망',
    en: 'a statement of what is expected to happen, based on data',
    ex: 'I think your {forecast} is a bit too modest.'
  },
  {
    id: 'crystal-ball', cat: 'w2-biz', t: 'crystal ball',
    ko: '수정구슬 (미래는 알 수 없다는 뜻)',
    en: 'a glass ball used by fortune tellers; used to say the future cannot be predicted',
    ex: 'I don’t have a {crystal ball}, so I can’t tell you what will happen.'
  },
  {
    id: 'bottom-line', cat: 'w2-biz', t: 'bottom line',
    ko: '순이익 / 가장 중요한 것',
    en: 'the final profit or loss; also the most important point',
    ex: 'The {bottom line} is revenue and profit.'
  },
  {
    id: 'pitch', cat: 'w2-biz', t: 'pitch / sales pitch',
    ko: '설득하는 세일즈 화법',
    en: 'a persuasive speech or technique used to sell something',
    ex: 'The salesman gave me a long sales {pitch} about his vacuum cleaners.'
  },
  {
    id: 'hit-your-goals', cat: 'w2-biz', t: 'hit your goals',
    ko: '목표를 달성하다',
    en: 'to reach a target or goal',
    ex: 'We {hit our goals} last year — about 105%.'
  },
  {
    id: 'hit-and-miss', cat: 'w2-biz', t: 'hit and miss',
    ko: '될 때도 있고 안 될 때도 있는',
    en: 'sometimes good and sometimes bad; not reliable',
    ex: 'The service has been {hit and miss} since the new manager arrived.'
  },
  {
    id: 'take-on-staff', cat: 'w2-biz', t: 'take on staff',
    ko: '직원을 채용하다',
    en: 'to hire employees (same as bring on staff)',
    ex: 'We are definitely going to {take on more staff} next year.'
  },
  {
    id: 'manage-to', cat: 'w2-biz', t: 'manage to',
    ko: '힘들게 해내다',
    en: 'to succeed in doing something with some difficulty',
    ex: 'We might just {manage to} repeat this year’s sales.'
  },
  {
    id: 'bound-to', cat: 'w2-biz', t: 'bound to',
    ko: '반드시 ~할 것이다',
    en: 'certain or sure to happen, slightly weaker than “certain to”',
    ex: 'Sales are {bound to} increase by at least 7%.'
  },
  {
    id: 'certainly-wont', cat: 'w2-biz', t: 'certainly won’t',
    ko: '절대 ~하지 않을 것이다',
    en: 'used to say that something is impossible and will definitely not happen',
    ex: 'They {certainly won’t} make it on time — they are stuck in traffic.'
  },
  {
    id: 'cant-possibly', cat: 'w2-biz', t: 'can’t possibly',
    ko: '도저히 ~할 수 없다',
    en: 'used to emphasize that something is impossible',
    ex: 'We {can’t possibly} increase salaries by 10%.'
  },
  {
    id: 'i-doubt', cat: 'w2-biz', t: 'I doubt + 절',
    ko: '~아닐 것 같다',
    en: 'used to say you think something is unlikely; the clause follows directly',
    ex: '{I doubt} we’ll be moving to another country in the next two years.'
  },
  {
    id: 'unlikely-to', cat: 'w2-biz', t: 'be unlikely to',
    ko: '~할 것 같지 않은',
    en: 'not expected to happen',
    ex: 'We are {unlikely to} see any real improvement until the last quarter.'
  },
  {
    id: 'most-likely', cat: 'w2-biz', t: 'most likely',
    ko: '십중팔구, 유력하게',
    en: 'very probably',
    ex: 'There will {most likely} be another tax hike next year.'
  },
  {
    id: 'realistically', cat: 'w2-biz', t: 'realistically',
    ko: '현실적으로',
    en: 'in a way that is possible in real life',
    ex: 'What do you think you could {realistically} achieve?'
  },
  {
    id: 'if-my-calculations', cat: 'w2-biz', t: 'if my calculations are correct',
    ko: '내 계산이 맞다면',
    en: 'used to hedge a forecast instead of stating it as a fact',
    ex: '{If my calculations are correct}, we might just repeat this year’s sales.'
  },
  {
    id: 'that-may-be', cat: 'w2-biz', t: 'that may be, but …',
    ko: '그럴 수도 있지만',
    en: 'used to disagree politely after accepting part of what someone said',
    ex: '{That may be}, Joe, but many of our customers are really suffering.'
  },
  {
    id: 'as-i-am-sure-you-know', cat: 'w2-biz', t: 'as I’m sure you know',
    ko: '아시다시피',
    en: 'used to introduce something the listener probably already knows',
    ex: '{As I’m sure you know}, the Midwest is very slow right now.'
  },
  {
    id: 'keep-up-good-work', cat: 'w2-biz', t: 'keep up the good work',
    ko: '계속 잘해라',
    en: 'used to tell someone to continue doing well',
    ex: 'That’s much better. {Keep up the good work}.'
  },
  {
    id: 'coin', cat: 'w2-biz', t: 'coin',
    ko: '새 말을 만들어 내다',
    en: 'to create or invent a new word or expression',
    ex: 'The term was {coined} from a very European view of the world.'
  },
  {
    id: 'centric', cat: 'w2-biz', t: '-centric / Eurocentric',
    ko: '~중심의 / 유럽 중심의',
    en: 'a word ending meaning “centered on”; a view of the world that puts Europe at the center',
    ex: 'The word was made from a {Eurocentric} view of the world.'
  },
  {
    id: 'egocentric', cat: 'w2-biz', t: 'egocentric',
    ko: '자기 중심적인',
    en: 'centered on oneself; thinking only about yourself',
    ex: 'He is so {egocentric} that he never asks about anyone else.'
  },
  {
    id: 'poaching', cat: 'w2-biz', t: 'poaching',
    ko: '(경쟁사 직원을) 빼가는 것',
    en: 'illegally hunting animals; in business, recruiting staff away from a competitor',
    ex: 'Several of our engineers were lost to {poaching} this year.'
  },
  {
    id: 'employee-turnover', cat: 'w2-biz', t: 'employee turnover',
    ko: '이직률',
    en: 'the rate at which employees leave and are replaced',
    ex: 'High {employee turnover} is a sign that retention is failing.'
  },
  {
    id: 'employee-retention', cat: 'w2-biz', t: 'employee retention',
    ko: '직원 유지(율)',
    en: 'the ability to keep employees in the company',
    ex: 'If they manage {employee retention} poorly, a competitor will take the staff.'
  },
  {
    id: 'output', cat: 'w2-biz', t: 'output',
    ko: '산출량, 생산량',
    en: 'the amount a factory or company produces',
    ex: 'They had to reduce {output} because of supply chain issues.'
  },
  {
    id: 'outcome', cat: 'w2-biz', t: 'outcome',
    ko: '결과',
    en: 'the final result of a process or decision',
    ex: 'We are still waiting for the {outcome} of the negotiations.'
  },
  {
    id: 'prospect', cat: 'w2-biz', t: 'prospect',
    ko: '잠재 고객',
    en: 'a possible future customer',
    ex: 'If our best {prospect} comes through, we’re likely to hit 6%.'
  },
  {
    id: 'come-through', cat: 'w2-biz', t: 'come through',
    ko: '(기대대로) 성사되다',
    en: 'to succeed or happen as hoped',
    ex: 'If the deal {comes through}, we’ll hit our target.'
  },
  {
    id: 'foot-traffic', cat: 'w2-biz', t: 'foot traffic',
    ko: '매장 앞 유동 인구',
    en: 'the number of people walking past or into a store',
    ex: '{Foot traffic} is slow at the end of the year.'
  },
  {
    id: 'supply-chain', cat: 'w2-biz', t: 'supply chain',
    ko: '공급망',
    en: 'the system that supplies materials and delivers products',
    ex: '{Supply chain} issues can stop production completely.'
  },
  {
    id: 'natural-disaster', cat: 'w2-biz', t: 'natural disaster',
    ko: '자연재해',
    en: 'a disaster caused by nature, such as a flood or a hurricane',
    ex: 'A {natural disaster} can make our forecasts go crazy.'
  },
  {
    id: 'labor-union', cat: 'w2-biz', t: 'labor union',
    ko: '노동조합',
    en: 'an organization of workers that protects their interests',
    ex: 'Our company does not have a {labor union}.'
  },
  {
    id: 'unionize', cat: 'w2-biz', t: 'unionize',
    ko: '노조를 결성하다',
    en: 'to form or join a labor union',
    ex: 'Someone tried to {unionize} a couple of years ago, but failed.'
  },
  {
    id: 'tax-hike', cat: 'w2-biz', t: 'tax hike',
    ko: '세금 인상',
    en: 'an increase in the amount of tax people must pay',
    ex: 'The government announced a {tax hike} for next year.'
  },
  {
    id: 'strike', cat: 'w2-biz', t: 'strike',
    ko: '파업',
    en: 'a period when workers stop working as a protest',
    ex: 'Even after the {strike} ended, output stayed under 100,000 units.'
  },

  /* ─────────── 12/3 국제시장·공급망 (w2-market) ─────────── */
  {
    id: 'sector', cat: 'w2-market', t: 'sector',
    ko: '부문, 산업 분야 (가장 큰 단위)',
    en: 'a large part of an economy or industry — the biggest of the three ways of dividing a market',
    ex: 'He works in the insurance {sector}.'
  },
  {
    id: 'segment', cat: 'w2-market', t: 'segment',
    ko: '시장 세그먼트, 고객군',
    en: 'a smaller group inside a market with its own needs',
    ex: 'We target the luxury {segment} of the car market.'
  },
  {
    id: 'niche', cat: 'w2-market', t: 'niche',
    ko: '틈새시장',
    en: 'a small, specific part of a market — the smallest of the three ways of dividing a market',
    ex: 'Vegetarian food targets a {niche} market.'
  },
  {
    id: 'break-into', cat: 'w2-market', t: 'break into',
    ko: '시장에 처음 진출하다',
    en: 'to start selling in a new market for the first time',
    ex: 'We hope to {break into} the Vietnamese market next year.'
  },
  {
    id: 'penetrate', cat: 'w2-market', t: 'penetrate',
    ko: '시장을 뚫고 들어가다',
    en: 'to succeed in entering a market and selling there',
    ex: 'It is hard to {penetrate} a market that is already saturated.'
  },
  {
    id: 'get-a-foothold', cat: 'w2-market', t: 'get a foothold in',
    ko: '시장에 발판을 마련하다',
    en: 'to gain a small position in a market from which you can grow',
    ex: 'We {got a foothold in} the US market through a partnership.'
  },
  {
    id: 'retreat-from', cat: 'w2-market', t: 'retreat from',
    ko: '시장에서 물러나다',
    en: 'to reduce your activity in a market and slowly move back, without leaving completely',
    ex: 'The chain is {retreating from} some American neighborhoods.'
  },
  {
    id: 'pull-out-of', cat: 'w2-market', t: 'pull out of',
    ko: '시장에서 완전히 철수하다',
    en: 'to stop doing business in a market completely',
    ex: 'They {pulled out of} the market after two years of losses.'
  },
  {
    id: 'phase-out', cat: 'w2-market', t: 'phase out',
    ko: '(제품을) 단계적으로 없애다',
    en: 'to stop making or selling a product gradually',
    ex: 'All the flip phones were {phased out} after smartphones arrived.'
  },
  {
    id: 'withdraw-a-product', cat: 'w2-market', t: 'withdraw a product',
    ko: '(제품을) 시장에서 거두어들이다',
    en: 'to remove a product from the market',
    ex: 'The company {withdrew the product} after the design fault.'
  },
  {
    id: 'recall-a-product', cat: 'w2-market', t: 'recall a product',
    ko: '(제품을) 리콜하다',
    en: 'to ask customers to return a product because something is wrong with it',
    ex: 'The car maker {recalled} 20,000 vehicles.'
  },
  {
    id: 'license-a-product', cat: 'w2-market', t: 'license a product',
    ko: '(특허·기술을) 라이선스하다',
    en: 'to give another company official permission to make or sell your product',
    ex: 'We {licensed} the technology to a local firm.'
  },
  {
    id: 'launch-a-product', cat: 'w2-market', t: 'launch a product',
    ko: '제품을 출시하다',
    en: 'to start selling a new product',
    ex: 'We {launched the product} in March.'
  },
  {
    id: 'roll-out', cat: 'w2-market', t: 'roll out',
    ko: '출시 범위를 넓히다',
    en: 'to make a new product available in more places or to more people',
    ex: 'They {rolled out} the service nationwide.'
  },
  {
    id: 'saturate', cat: 'w2-market', t: 'saturate',
    ko: '시장을 포화시키다',
    en: 'to fill a market so that there is no room for more products',
    ex: 'Cheap phones have {saturated} the market.'
  },
  {
    id: 'market-saturation', cat: 'w2-market', t: 'market saturation',
    ko: '시장 포화',
    en: 'a situation in which there are too many sellers or products in a market',
    ex: '{Market saturation} at home pushed the company overseas.'
  },
  {
    id: 'manufacturer', cat: 'w2-market', t: 'manufacturer',
    ko: '제조사',
    en: 'a company that makes goods, usually in large quantities',
    ex: 'The {manufacturer} ships the parts to the distributor.'
  },
  {
    id: 'distributor', cat: 'w2-market', t: 'distributor',
    ko: '유통사',
    en: 'a company that buys goods and delivers them to shops as part of the supply chain',
    ex: 'We work with a local {distributor} in each country.'
  },
  {
    id: 'wholesaler', cat: 'w2-market', t: 'wholesaler',
    ko: '도매상',
    en: 'a company that buys goods in large quantities and sells them to shops',
    ex: 'Costco’s original model was a {wholesaler} for small businesses.'
  },
  {
    id: 'retailer', cat: 'w2-market', t: 'retailer',
    ko: '소매상',
    en: 'a business that sells goods directly to the public',
    ex: 'The {retailer} deals directly with customers.'
  },
  {
    id: 'red-tape', cat: 'w2-market', t: 'red tape',
    ko: '번거로운 행정 절차',
    en: 'official rules and paperwork that make things slow and difficult (uncountable)',
    ex: 'There’s too much {red tape} when you set up a business.'
  },
  {
    id: 'bureaucracy', cat: 'w2-market', t: 'bureaucracy',
    ko: '관료제',
    en: 'a system of government or management with many levels and rules',
    ex: 'Government {bureaucracy} slows down market entry.'
  },
  {
    id: 'hinder', cat: 'w2-market', t: 'hinder',
    ko: '막다, 어렵게 만들다',
    en: 'to make it difficult for something to happen',
    ex: 'Strict regulations {hinder} a company’s entry into a market.'
  },
  {
    id: 'monetary-regulations', cat: 'w2-market', t: 'monetary regulations',
    ko: '금융·외환 규제',
    en: 'official rules about money, such as tax and currency controls',
    ex: 'Tight {monetary regulations} kept the profits in the country.'
  },
  {
    id: 'political-stability', cat: 'w2-market', t: 'political stability',
    ko: '정치적 안정',
    en: 'a situation in which a country’s government is steady and unlikely to change suddenly',
    ex: 'Exporters prefer countries with {political stability}.'
  },
  {
    id: 'buying-habits', cat: 'w2-market', t: 'buying habits',
    ko: '구매 습관',
    en: 'the usual ways in which people decide what to buy',
    ex: 'The purchasing behaviour of consumers is their {buying habits}.'
  },
  {
    id: 'income-distribution', cat: 'w2-market', t: 'income distribution',
    ko: '소득 분배',
    en: 'the way a country’s wealth is shared among its people',
    ex: '{Income distribution} is a term economists use to describe how wealth is shared.'
  },
  {
    id: 'declining-market', cat: 'w2-market', t: 'a declining market',
    ko: '축소되는 시장',
    en: 'a market that is getting smaller',
    ex: 'The company decided to leave a {declining market}.'
  },
  {
    id: 'expanding-market', cat: 'w2-market', t: 'an expanding market',
    ko: '성장하는 시장',
    en: 'a market that is growing',
    ex: 'Semiconductors are an {expanding market} in Korea.'
  },

  /* ─────────── 12/5 2교시 사라진 기술·미래 (w2-world) ─────────── */
  {
    id: 'obsolete', cat: 'w2-world', t: 'obsolete',
    ko: '더 이상 쓰이지 않는, 한물간',
    en: 'no longer produced, used or useful; replaced by something newer',
    ex: 'Landlines are {obsolete} — no one has a home phone these days.'
  },
  {
    id: 'outdated', cat: 'w2-world', t: 'outdated',
    ko: '시대에 뒤진',
    en: 'old-fashioned and no longer useful',
    ex: 'Some of those skills feel {outdated} now.'
  },
  {
    id: 'landline', cat: 'w2-world', t: 'landline',
    ko: '유선 전화',
    en: 'a telephone connected by wire, not a mobile phone',
    ex: 'We don’t have a {landline} anymore.'
  },
  {
    id: 'floppy-disk', cat: 'w2-world', t: 'floppy disk',
    ko: '플로피디스크',
    en: 'an old magnetic disk used to store computer data',
    ex: 'My first computer used a {floppy disk}.'
  },
  {
    id: 'vhs-tape', cat: 'w2-world', t: 'VHS tape',
    ko: '비디오테이프',
    en: 'an old videotape format',
    ex: 'Some people still keep a {VHS tape} in a drawer.'
  },
  {
    id: 'dial-up-modem', cat: 'w2-world', t: 'dial-up modem',
    ko: '전화 접속 모뎀',
    en: 'an old device that connected to the internet over phone lines',
    ex: 'The {dial-up modem} made that beeping sound when it connected.'
  },
  {
    id: 'pager', cat: 'w2-world', t: 'pager',
    ko: '삐삐, 호출기 (beeper)',
    en: 'a small device that beeps when someone sends you a message',
    ex: 'I had a little blue {pager} and I was very proud of it.'
  },
  {
    id: 'crt', cat: 'w2-world', t: 'CRT',
    ko: '브라운관 (두꺼운 TV·모니터)',
    en: 'cathode-ray tube; the old thick TV or monitor',
    ex: 'No one uses a {CRT} monitor anymore.'
  },
  {
    id: 'payphone', cat: 'w2-world', t: 'payphone',
    ko: '공중전화',
    en: 'a public telephone you pay to use',
    ex: 'Payphones are gone in Korea; you can still find a {payphone} in some US cities.'
  },
  {
    id: 'bank-book', cat: 'w2-world', t: 'bank book',
    ko: '통장',
    en: 'a printed passbook that records your bank account',
    ex: 'I have a {bank book} at home, but I never take it out.'
  },
  {
    id: 'trillion', cat: 'w2-world', t: 'trillion',
    ko: '1조',
    en: '1,000,000,000,000; each comma adds three digits',
    ex: 'One {trillion} is a thousand billion.'
  },
  {
    id: 'downtime', cat: 'w2-world', t: 'downtime',
    ko: '설비 가동 중단 시간',
    en: 'time when equipment or a system is not working',
    ex: 'Problems with equipment have caused {downtime} this month.'
  },
  {
    id: 'consolidate', cat: 'w2-world', t: 'consolidate',
    ko: '하나로 합치다',
    en: 'to combine several things into one',
    ex: 'The next step is {consolidating} the supply.'
  },
  {
    id: 'stand-your-ground', cat: 'w2-world', t: 'stand your ground',
    ko: '(물러서지 않고) 맞서다',
    en: 'a law that lets you defend yourself with force, even deadly force, without first retreating',
    ex: 'Under the law you can {stand your ground} if someone attacks you.'
  },
  {
    id: 'self-defense', cat: 'w2-world', t: 'self-defense',
    ko: '정당방위',
    en: 'the act of protecting yourself from an attack',
    ex: 'He acted in {self-defense} when the man dragged him out of the elevator.'
  },
  {
    id: 'lethal-force', cat: 'w2-world', t: 'lethal force',
    ko: '치명적 무력',
    en: 'force that is likely to cause death',
    ex: 'The law allows {lethal force} when someone attacks you in your own space.'
  },
  {
    id: 'liability', cat: 'w2-world', t: 'liability',
    ko: '법적 책임',
    en: 'legal responsibility for damage or injury',
    ex: 'In Korea, you can still face {liability} even when you were the one attacked.'
  },
  {
    id: 'provoke', cat: 'w2-world', t: 'provoke',
    ko: '도발하다',
    en: 'to make someone angry on purpose so that they react',
    ex: 'The big man {provoked} him first — he never even touched him.'
  },
  {
    id: 'contention', cat: 'w2-world', t: 'contention',
    ko: '논쟁, 이견',
    en: 'strong disagreement and argument',
    ex: 'Gun laws cause a lot of {contention} in the U.S.'
  },
  {
    id: 'go-blue', cat: 'w2-world', t: 'go blue',
    ko: '(주가) 민주당을 뽑다 (반대는 go red)',
    en: 'of a state, to vote for the Democratic or the Republican Party',
    ex: 'Texas {went blue} for the first time in 36 years.'
  },
  {
    id: 'governor', cat: 'w2-world', t: 'governor',
    ko: '주지사',
    en: 'the elected head of a U.S. state',
    ex: 'A {governor} is the head of the state.'
  },
  {
    id: 'subscription-rate', cat: 'w2-world', t: 'subscription rate',
    ko: '구독률',
    en: 'the percentage of people who pay to receive something regularly',
    ex: 'Korea’s newspaper {subscription rate} is about 5%.'
  },
  {
    id: 'driverless-vehicle', cat: 'w2-world', t: 'driverless vehicle',
    ko: '자율주행차',
    en: 'a car that drives itself without a person',
    ex: 'A {driverless vehicle} is not suitable for our roads yet.'
  },
  {
    id: 'infrastructure', cat: 'w2-world', t: 'infrastructure',
    ko: '기반 시설',
    en: 'the basic systems a country needs, such as roads, power and networks',
    ex: 'The whole traffic system has to change, and that needs money and time — the {infrastructure} is not ready.'
  },
  {
    id: 'breakthrough', cat: 'w2-world', t: 'breakthrough',
    ko: '획기적 발견',
    en: 'an important discovery that solves a problem',
    ex: 'The proof was a major {breakthrough} in fluid dynamics.'
  },
  {
    id: 'turbulence', cat: 'w2-world', t: 'turbulence',
    ko: '난류, 난기류',
    en: 'irregular, chaotic movement of air or water',
    ex: 'The result could improve {turbulence} and storm modeling.'
  },
  {
    id: 'lead-time', cat: 'w2-world', t: 'lead time',
    ko: '리드타임, 대응 여유 시간',
    en: 'the time between a warning and the event itself',
    ex: 'AI gives 12 to 24 hours of extra {lead time} for hurricane tracking.'
  },
  {
    id: 'habitat', cat: 'w2-world', t: 'habitat',
    ko: '거주지, 서식지',
    en: 'the place where people or animals live',
    ex: 'Will humanity build a {habitat} on Mars one day?'
  },
  {
    id: 'baby-steps', cat: 'w2-world', t: 'baby steps',
    ko: '한 걸음씩의 작은 진전',
    en: 'small amounts of progress made one at a time',
    ex: 'We’re making {baby steps} toward that goal.'
  },
  {
    id: 'irrelevant', cat: 'w2-world', t: 'irrelevant',
    ko: '무관한',
    en: 'not connected to the subject or situation',
    ex: 'The distant future is {irrelevant} to my life.'
  },
  {
    id: 'birth-rate', cat: 'w2-world', t: 'birth rate',
    ko: '출생률',
    en: 'the number of babies born in a population',
    ex: 'Korea’s {birth rate} keeps falling.'
  },
  {
    id: 'rainforest', cat: 'w2-world', t: 'rainforest',
    ko: '열대우림',
    en: 'a thick tropical forest with heavy rainfall',
    ex: 'Borneo’s {rainforest} is one of the oldest in the world.'
  },
  {
    id: 'cheating-scandal', cat: 'w2-world', t: 'cheating scandal',
    ko: '부정행위 스캔들',
    en: 'a case in which people are caught breaking the rules to win',
    ex: 'The exam {cheating scandal} shocked the country.'
  },
  {
    id: 'solidify', cat: 'w2-world', t: 'solidify',
    ko: '굳어지다, 확실히 자리 잡다',
    en: 'to become firm or fixed; to stay in your memory',
    ex: 'When you use the word yourself, it {solidifies} in your mind.'
  },
  {
    id: 'exposure', cat: 'w2-world', t: 'exposure',
    ko: '반복 노출',
    en: 'the experience of seeing or using something repeatedly',
    ex: '{Exposure} is what makes a word stay.'
  },
  {
    id: 'recite', cat: 'w2-world', t: 'recite',
    ko: '암송하다, 소리 내어 외우다',
    en: 'to say something aloud from memory',
    ex: 'Have the app {recite} the words to you while you drive.'
  },
  {
    id: 'overdo-it', cat: 'w2-world', t: 'overdo it / burn out',
    ko: '과하게 해서 지치다',
    en: 'to do too much, so that you become exhausted',
    ex: 'Don’t {overdo it} — you’ll burn out before the exam.'
  },
  {
    id: 'networking', cat: 'w2-world', t: 'networking',
    ko: '인맥 쌓기',
    en: 'building work relationships with other people',
    ex: 'The CEO and the CFO do their {networking} on the golf course.'
  },

  /* ─────────── 12/10 비즈니스 이디엄 10선 ─────────── */
  {
    id: 'wires-crossed', cat: 'w3-idiom', t: 'get one’s wires crossed',
    ko: '연락이 엇갈려 서로 오해하다',
    en: 'to misunderstand each other because messages or information did not reach the right person',
    ex: 'We {got our wires crossed} — I thought the room was booked, and you thought I had booked it.'
  },
  {
    id: 'foot-in-the-door', cat: 'w3-idiom', t: 'a foot in the door',
    ko: '발판을 얻다, 시장·조직에 첫 진입하다',
    en: 'a first small step that gives you the chance to get more later, such as a first contract or entry into a market',
    ex: 'The small pilot order gave us {a foot in the door} with the retailer.'
  },
  {
    id: 'ahead-of-the-curve', cat: 'w3-idiom', t: 'ahead of the curve',
    ko: '경쟁자보다 앞서 있다',
    en: 'more advanced or quicker to act than other people or companies',
    ex: 'We were {ahead of the curve} on digital claims, so we won the account.'
  },
  {
    id: 'bring-to-the-table', cat: 'w3-idiom', t: 'bring (something) to the table',
    ko: '(능력·경험을) 내놓다, 기여하다',
    en: 'to offer abilities, skills, knowledge or experience that are useful to a group or a deal',
    ex: 'What do you {bring to the table} that the other candidates do not?'
  },
  {
    id: 'all-hands-on-deck', cat: 'w3-idiom', t: 'all hands on deck',
    ko: '전원 총동원',
    en: 'used when everyone must help because there is a lot of work or an urgent situation',
    ex: 'It is {all hands on deck} until the audit is filed.'
  },
  {
    id: 'midnight-oil', cat: 'w3-idiom', t: 'burn the midnight oil',
    ko: '밤늦게까지 일하다',
    en: 'to work late into the night, especially before a deadline',
    ex: 'We {burned the midnight oil} to finish the year-end report.'
  },
  {
    id: 'drawing-board', cat: 'w3-idiom', t: 'back to the drawing board',
    ko: '처음부터 다시 시작하다',
    en: 'to start again from the beginning because a plan or idea has failed',
    ex: 'The regulator rejected the wording, so it is {back to the drawing board}.'
  },
  {
    id: 'ballpark', cat: 'w3-idiom', t: 'ballpark figure',
    ko: '대략의 수치, 어림값',
    en: 'an approximate number based on memory or estimation rather than exact data',
    ex: 'We do not have the final number yet, but the loss is around two million dollars, {ballpark}.'
  },
  {
    id: 'by-the-book', cat: 'w3-idiom', t: 'by the book',
    ko: '규정대로, 원칙대로',
    en: 'strictly according to the rules and regulations',
    ex: 'Every claim is handled {by the book}, so we have no compliance exposure.'
  },
  {
    id: 'cut-corners', cat: 'w3-idiom', t: 'cut corners',
    ko: '절차를 건너뛰다, 요령을 부리다',
    en: 'to do something in the cheapest or quickest way by skipping normal steps, usually with a bad result',
    ex: 'If we {cut corners} on the checks, the audit will find it.'
  },

  /* ─────────── 12/10 마케팅·비즈니스 어휘 17 ─────────── */
  {
    id: 'downturn', cat: 'w3-mkt', t: 'downturn',
    ko: '경기 하강, 실적 악화',
    en: 'a period when business activity or the economy falls',
    ex: 'The industry is facing a {downturn} this year.'
  },
  {
    id: 'upturn', cat: 'w3-mkt', t: 'upturn',
    ko: '호전, 상승 전환',
    en: 'an improvement in the economy or in a business situation',
    ex: 'Analysts expect an {upturn} in the second half of the year.'
  },
  {
    id: 'exploit', cat: 'w3-mkt', t: 'exploit',
    ko: '활용하다, 공략하다',
    en: 'to use something, especially a weakness or an opportunity, to gain an advantage',
    ex: 'We {exploited} the competitor’s weakness in service speed.'
  },
  {
    id: 'offset', cat: 'w3-mkt', t: 'offset',
    ko: '상쇄하다 (과거·과거분사도 offset)',
    en: 'to balance or reduce the effect of something negative with something positive; the past form is also offset',
    ex: 'Higher investment income {offset} the rise in claims.'
  },
  {
    id: 'volatility', cat: 'w3-mkt', t: 'volatility',
    ko: '변동성',
    en: 'the tendency to change suddenly and unpredictably',
    ex: 'High {volatility} makes long-term planning difficult.'
  },
  {
    id: 'sleek', cat: 'w3-mkt', t: 'sleek',
    ko: '세련되고 공간 효율적인',
    en: 'modern, elegant and efficient in design, often taking little space (positive)',
    ex: 'They launched a {sleek}, space-saving device.'
  },
  {
    id: 'slick', cat: 'w3-mkt', t: 'slick',
    ko: '미끄러운 / 겉만 번지르르한',
    en: 'smooth and slippery; of a person or style, too smooth to be sincere (usually negative)',
    ex: 'His {slick} presentation had no substance behind it.'
  },
  {
    id: 'simultaneously', cat: 'w3-mkt', t: 'simultaneously',
    ko: '동시에',
    en: 'at the same time',
    ex: 'The two systems were launched {simultaneously}.'
  },
  {
    id: 'segmentation', cat: 'w3-mkt', t: 'segmentation',
    ko: '시장 세분화',
    en: 'dividing a market into smaller groups of customers with similar needs, such as by age, income or region',
    ex: '{Segmentation} by population density changed our channel strategy.'
  },
  {
    id: 'marketing-campaign', cat: 'w3-mkt', t: 'marketing campaign',
    ko: '마케팅(판촉) 캠페인',
    en: 'a planned set of marketing activities with a single goal',
    ex: 'The winter {marketing campaign} runs from November to January.'
  },
  {
    id: 'market-leader', cat: 'w3-mkt', t: 'market leader',
    ko: '시장 선도 기업',
    en: 'the company with the largest share of a market',
    ex: 'We are the {market leader} in long-term savings products.'
  },
  {
    id: 'brand-image', cat: 'w3-mkt', t: 'brand image',
    ko: '브랜드 이미지 (인식)',
    en: 'the way people perceive a brand',
    ex: 'The safety award improved the {brand image} among families.'
  },
  {
    id: 'brand-awareness', cat: 'w3-mkt', t: 'brand awareness',
    ko: '브랜드 인지도',
    en: 'how well known a brand is among its target customers',
    ex: 'The marathon sponsorship raised {brand awareness} among runners.'
  },
  {
    id: 'brand-loyalty', cat: 'w3-mkt', t: 'brand loyalty',
    ko: '브랜드 충성도 (재구매)',
    en: 'how consistently customers return to the same brand',
    ex: 'Strong {brand loyalty} shows up as a higher renewal rate.'
  },
  {
    id: 'company-sponsored', cat: 'w3-mkt', t: 'company-sponsored',
    ko: '회사가 지원하는',
    en: 'paid for by the employer',
    ex: 'More than half of the students take {company-sponsored} lessons.'
  },
  {
    id: 'thin-margin', cat: 'w3-mkt', t: 'thin margin',
    ko: '박한 마진',
    en: 'a small difference between what something costs and what it sells for',
    ex: 'Auto insurance runs on {thin margins}, so a small rise in claims hurts.'
  },
  {
    id: 'rate-reduction', cat: 'w3-mkt', t: 'rate reduction',
    ko: '요율 인하',
    en: 'a cut in the price charged, especially when ordered by a regulator',
    ex: 'After a profitable year, the regulator pushed for a {rate reduction}.'
  },

  /* ─────────── 12/12 시장조사·설문 어휘 29 ─────────── */
  {
    id: 'market-research', cat: 'w3-research', t: 'market research',
    ko: '시장 조사',
    en: 'the activity of collecting and studying information about customers, competitors and a market',
    ex: 'We hired an outside firm to do the {market research} for the new product.'
  },
  {
    id: 'conduct-a-survey', cat: 'w3-research', t: 'conduct a survey / research',
    ko: '조사·설문을 실시하다',
    en: 'to carry out research or a survey, especially in a formal or organized way',
    ex: 'We {conducted a survey} of 1,200 customers before the launch.'
  },
  {
    id: 'quantitative-data', cat: 'w3-research', t: 'quantitative data',
    ko: '양적 데이터',
    en: 'information that can be measured and expressed in numbers',
    ex: '{Quantitative data} showed that 62% of drivers worry about premiums.'
  },
  {
    id: 'qualitative-data', cat: 'w3-research', t: 'qualitative data',
    ko: '질적 데이터',
    en: 'information about opinions, feelings and reasons rather than numbers',
    ex: '{Qualitative data} explained why they worry about premiums.'
  },
  {
    id: 'closed-ended', cat: 'w3-research', t: 'closed-ended question',
    ko: '선택지형 질문',
    en: 'a question that offers a fixed set of answers to choose from',
    ex: '{Closed-ended questions} are quick to answer and easy to count.'
  },
  {
    id: 'open-ended', cat: 'w3-research', t: 'open-ended question',
    ko: '열린 질문',
    en: 'a question that invites the respondent to answer freely in their own words',
    ex: 'Start with an {open-ended question}, then narrow down.'
  },
  {
    id: 'respondent', cat: 'w3-research', t: 'respondent',
    ko: '응답자',
    en: 'a person who answers the questions in a survey or a research study',
    ex: 'Half of the {respondents} were under forty.'
  },
  {
    id: 'sample', cat: 'w3-research', t: 'sample',
    ko: '표본',
    en: 'the group of people chosen from a larger group to take part in a study',
    ex: 'Our {sample} was too small to be reliable.'
  },
  {
    id: 'questionnaire', cat: 'w3-research', t: 'questionnaire',
    ko: '설문지',
    en: 'a written set of questions used to collect information from people',
    ex: 'The {questionnaire} has twelve items and takes five minutes.'
  },
  {
    id: 'focus-group', cat: 'w3-research', t: 'focus group',
    ko: '표적집단면접 (포커스 그룹)',
    en: 'a small group of people brought together to discuss a product, service or idea',
    ex: 'We ran two {focus groups} before the launch.'
  },
  {
    id: 'in-depth-interview', cat: 'w3-research', t: 'in-depth interview',
    ko: '심층 인터뷰',
    en: 'a long, detailed conversation with one person to understand their views deeply',
    ex: '{In-depth interviews} revealed what the survey had missed.'
  },
  {
    id: 'mystery-shopper', cat: 'w3-research', t: 'mystery shopper',
    ko: '미스터리 쇼퍼 (암행 점검)',
    en: 'someone who poses as a customer in order to check the quality of a service',
    ex: 'A {mystery shopper} tested how the call center handled complaints.'
  },
  {
    id: 'consumer-insight', cat: 'w3-research', t: 'consumer insight',
    ko: '소비자 인사이트',
    en: 'a deep and useful understanding of why customers think and behave as they do',
    ex: 'The {consumer insight} was that people buy certainty, not a product.'
  },
  {
    id: 'pilot-study', cat: 'w3-research', t: 'pilot study',
    ko: '예비 조사',
    en: 'a small first test of a survey, product or plan before the full version',
    ex: 'We ran a {pilot study} with fifty customers.'
  },
  {
    id: 'benchmark', cat: 'w3-research', t: 'benchmark',
    ko: '벤치마크, 비교 기준',
    en: 'a standard or point of reference used to compare performance',
    ex: 'We {benchmark} our results against the market average.'
  },
  {
    id: 'attitude', cat: 'w3-research', t: 'attitude',
    ko: '태도',
    en: 'a settled way of thinking or feeling about something',
    ex: '{Attitudes} toward natural remedies vary widely by age.'
  },
  {
    id: 'preferred-method', cat: 'w3-research', t: 'preferred method',
    ko: '선호하는 방식',
    en: 'the way of doing something that someone likes best',
    ex: 'What is your {preferred method} of making coffee at home?'
  },
  {
    id: 'primary-use-case', cat: 'w3-research', t: 'primary use case',
    ko: '주 용도',
    en: 'the main situation in which a product is used',
    ex: 'The first question asks about the {primary use case}.'
  },
  {
    id: 'use-case', cat: 'w3-research', t: 'use case',
    ko: '활용 사례',
    en: 'a particular situation in which a product or service is used',
    ex: 'Gaming and streaming are two very different {use cases}.'
  },
  {
    id: 'price-sensitivity', cat: 'w3-research', t: 'price sensitivity',
    ko: '가격 민감도',
    en: 'how strongly a buyer’s decision depends on price',
    ex: 'Business buyers show higher {price sensitivity} than casual readers.'
  },
  {
    id: 'capsule-machine', cat: 'w3-research', t: 'capsule machine',
    ko: '캡슐 커피 머신',
    en: 'a coffee machine that makes coffee from small sealed containers of ground coffee',
    ex: 'A {capsule machine} costs more up front than a drip machine.'
  },
  {
    id: 'pod-capsule', cat: 'w3-research', t: 'pod / capsule',
    ko: '캡슐',
    en: 'a small sealed container of coffee used in a capsule machine',
    ex: 'Each {pod} works out cheaper than a coffee shop espresso.'
  },
  {
    id: 'drip-coffee', cat: 'w3-research', t: 'drip coffee / filter coffee',
    ko: '드립 커피',
    en: 'coffee made by pouring hot water through ground coffee in a filter',
    ex: '{Drip coffee} is the default in most American homes.'
  },
  {
    id: 'instant-coffee', cat: 'w3-research', t: 'instant coffee',
    ko: '인스턴트 커피',
    en: 'coffee made from powder that dissolves in hot water',
    ex: 'She keeps {instant coffee} for when she wants just one cup.'
  },
  {
    id: 'espresso', cat: 'w3-research', t: 'espresso',
    ko: '에스프레소',
    en: 'strong coffee made by forcing hot water through finely ground coffee',
    ex: 'He orders an {espresso} after lunch.'
  },
  {
    id: 'ram', cat: 'w3-research', t: 'RAM',
    ko: '램, 주기억장치',
    en: 'the memory a device uses to run programs',
    ex: 'Games need plenty of {RAM} to run smoothly.'
  },
  {
    id: 'processor', cat: 'w3-research', t: 'processor',
    ko: '프로세서',
    en: 'the part of a device that performs calculations and runs programs',
    ex: 'A faster {processor} matters more for gaming than for reading.'
  },
  {
    id: 'battery-life', cat: 'w3-research', t: 'battery life',
    ko: '배터리 지속 시간',
    en: 'the length of time a device can work on one charge',
    ex: 'Long {battery life} is a must for gamers.'
  },
  {
    id: 'display-quality', cat: 'w3-research', t: 'display quality',
    ko: '화면 품질',
    en: 'how good a screen looks in terms of sharpness and colour',
    ex: 'For streaming, {display quality} comes first.'
  },

  /* ─────────── 12/12 어휘·표현 확장 34 ─────────── */
  {
    id: 'bracket', cat: 'w3-expr', t: 'bracket',
    ko: '(값의) 구간, 대',
    en: 'a range between two limits, used to group people or things',
    ex: 'Which age {bracket} do you fall into?'
  },
  {
    id: 'income-bracket', cat: 'w3-expr', t: 'income bracket',
    ko: '소득 구간',
    en: 'a range of income used for classification',
    ex: 'The ad is aimed at the middle {income bracket}.'
  },
  {
    id: 'tax-bracket', cat: 'w3-expr', t: 'tax bracket',
    ko: '과세 구간',
    en: 'a range of income taxed at a particular rate',
    ex: 'A raise can push you into a higher {tax bracket}.'
  },
  {
    id: 'risk-bracket', cat: 'w3-expr', t: 'risk bracket',
    ko: '위험 등급',
    en: 'a category of risk used to set insurance terms',
    ex: 'New drivers fall into a high {risk bracket}.'
  },
  {
    id: 'spectrum', cat: 'w3-expr', t: 'spectrum',
    ko: '범위, 스펙트럼',
    en: 'a range of opinions, qualities or positions between two extremes',
    ex: 'Where does the product sit on the {spectrum} between cheap and premium?'
  },
  {
    id: 'at-one-end', cat: 'w3-expr', t: 'at one end of the spectrum',
    ko: '스펙트럼의 한쪽 끝, 양 극단 중 하나',
    en: 'at one extreme of a range of possibilities',
    ex: 'At {one end of the spectrum} are premium buyers; at the other, bargain hunters.'
  },
  {
    id: 'fatigue', cat: 'w3-expr', t: 'fatigue',
    ko: '누적된 피로',
    en: 'extreme tiredness caused by long or repeated effort',
    ex: 'Decision {fatigue} makes people put off choosing.'
  },
  {
    id: 'recurring', cat: 'w3-expr', t: 'recurring',
    ko: '반복되는',
    en: 'happening again and again',
    ex: 'It is a {recurring} complaint from younger customers.'
  },
  {
    id: 'gloss-over', cat: 'w3-expr', t: 'gloss over',
    ko: '문제를 덮어 좋게 말하다',
    en: 'to avoid talking about something bad, or make it sound better than it is',
    ex: 'The report {glosses over} the cost of the new line.'
  },
  {
    id: 'inference', cat: 'w3-expr', t: 'make an inference',
    ko: '추론하다',
    en: 'to reach a conclusion from evidence that is not stated directly',
    ex: 'From the answers we can {make an inference} that price is the barrier.'
  },
  {
    id: 'draw-a-conclusion', cat: 'w3-expr', t: 'draw a conclusion',
    ko: '결론을 내리다',
    en: 'to form an opinion after considering the facts',
    ex: 'We can {draw the conclusion} that the line is aimed at the wrong buyers.'
  },
  {
    id: 'trade-off', cat: 'w3-expr', t: 'trade-off',
    ko: '맞바꿈, 상충 관계',
    en: 'a situation in which you accept one disadvantage in order to gain an advantage',
    ex: 'There is a {trade-off} between screen size and portability.'
  },
  {
    id: 'portability', cat: 'w3-expr', t: 'portability',
    ko: '휴대성',
    en: 'the quality of being easy to carry',
    ex: '{Portability} is the tablet’s core advantage over a TV.'
  },
  {
    id: 'gain-traction', cat: 'w3-expr', t: 'gain traction',
    ko: '반응을 얻다, 탄력을 받다',
    en: 'to start to be accepted or become popular',
    ex: 'The new model finally {gained traction} with younger buyers.'
  },
  {
    id: 'bulky', cat: 'w3-expr', t: 'bulky',
    ko: '부피가 큰',
    en: 'large and difficult to carry',
    ex: 'Younger buyers see the device as too big and {bulky}.'
  },
  {
    id: 'overpriced', cat: 'w3-expr', t: 'overpriced',
    ko: '가격이 지나치게 높은',
    en: 'costing more than it is worth',
    ex: 'The line is {overpriced} compared with competitors.'
  },
  {
    id: 'misdirected', cat: 'w3-expr', t: 'misdirected',
    ko: '방향이 잘못된',
    en: 'aimed at the wrong people or place',
    ex: 'The print advertising is {misdirected} toward older buyers.'
  },
  {
    id: 'positioning', cat: 'w3-expr', t: 'positioning',
    ko: '포지셔닝',
    en: 'the place a product or brand occupies in customers’ minds',
    ex: 'Cutting the price would damage the {positioning}.'
  },
  {
    id: 'price-point', cat: 'w3-expr', t: 'price point',
    ko: '판매 가격대',
    en: 'the price at which a product is sold, seen as a marketing decision',
    ex: 'The {price point} should stay high to protect the brand.'
  },
  {
    id: 'lean-model', cat: 'w3-expr', t: 'lean model',
    ko: '경량 운영 모델',
    en: 'an operating model with few staff and low fixed costs',
    ex: 'A {lean model} with one manager and a few freelancers could work in smaller cities.'
  },
  {
    id: 'vetted', cat: 'w3-expr', t: 'vetted',
    ko: '검증된',
    en: 'carefully checked for suitability or reliability',
    ex: 'They only work with {vetted} freelancers.'
  },
  {
    id: 'up-to-date', cat: 'w3-expr', t: 'up to date',
    ko: '최신의',
    en: 'having the most recent information or version',
    ex: 'Make sure the software is {up to date}.'
  },
  {
    id: 'default', cat: 'w3-expr', t: 'default',
    ko: '기본값',
    en: 'what happens or is used when no other choice is made',
    ex: 'Drip coffee is the {default}; capsules are the upgrade.'
  },
  {
    id: 'pay-for-itself', cat: 'w3-expr', t: 'pay for itself',
    ko: '본전을 뽑다',
    en: 'to save as much money as it cost',
    ex: 'The machine {pays for itself} in a few months.'
  },
  {
    id: 'dominant', cat: 'w3-expr', t: 'dominant',
    ko: '지배적인, 다수를 차지하는',
    en: 'most common or most important',
    ex: 'Drip coffee is {dominant} in most American homes.'
  },
  {
    id: 'household', cat: 'w3-expr', t: 'household',
    ko: '가구',
    en: 'all the people living together in one house',
    ex: 'The average {household} owns at least one coffee machine.'
  },
  {
    id: 'i-wonder-if', cat: 'w3-expr', t: 'I wonder if I could ask you…',
    ko: '혹시 여쭤봐도 될까요',
    en: 'a very polite way of introducing a question, used when the topic may feel sensitive',
    ex: '{I wonder if I could ask you} about your current insurance.'
  },
  {
    id: 'would-you-mind', cat: 'w3-expr', t: 'Would you mind telling me…?',
    ko: '…말씀해 주실 수 있을까요',
    en: 'a polite request for information that acknowledges the other person’s effort',
    ex: '{Would you mind telling me} roughly what you pay per month?'
  },
  {
    id: 'could-i-ask', cat: 'w3-expr', t: 'Could I ask…? / Might I ask…?',
    ko: '…여쭤봐도 될까요',
    en: 'a softened way of asking a question; might is more cautious than could',
    ex: '{Might I ask} what made you switch insurers?'
  },
  {
    id: 'sensitive-question', cat: 'w3-expr', t: 'sensitive question',
    ko: '민감한 질문',
    en: 'a question that may embarrass someone or feel too personal',
    ex: 'Income is a {sensitive question}, so ask it indirectly.'
  },
  {
    id: 'soften-a-question', cat: 'w3-expr', t: 'soften a question',
    ko: '질문을 부드럽게 하다',
    en: 'to make a question less direct or forceful',
    ex: 'Adding “I wonder if” {softens the question}.'
  },
  {
    id: 'it-seems-to-me', cat: 'w3-expr', t: 'it seems to me that…',
    ko: '제가 보기에는 …인 것 같습니다',
    en: 'used to give an opinion softly without confronting the other person',
    ex: '{It seems to me that} we are targeting the wrong age group.'
  },
  {
    id: 'i-strongly-feel', cat: 'w3-expr', t: 'I strongly feel that…',
    ko: '강하게 느낍니다',
    en: 'used to state an opinion with emphasis and take responsibility for it',
    ex: '{I strongly feel that} the brand needs a reset.'
  },
  {
    id: 'if-you-ask-me', cat: 'w3-expr', t: 'if you ask me',
    ko: '내 생각엔 말이야',
    en: 'used in informal speech to give a strong personal view',
    ex: '{If you ask me}, they are too big and bulky.'
  },
];
