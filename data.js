/* 영어수업 복습 단어 데이터
   - CURRENT_WEEK: '이번 주 단어 퀴즈'의 대상이 되는 주차/카테고리 id
   - ex 안의 { } 는 정답 부분 표시입니다. (설명에서는 굵게, 빈칸 문제에서는 ___ 로 바뀝니다)
   - 영영 뜻(en)은 수업 자료의 정의를 바탕으로 정리했습니다. */

const CURRENT_WEEK = {
  id: 'w1',
  name: '이번 주 단어 (11월 4주차)',
  tag: '이번 주 집중 테스트',
  desc: '11/26 커뮤니케이션 & 11/28 비교·비즈니스 핵심 86개',
  cats: ['comm', 'idiom', 'biz']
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
    ko: '오해하다 / 운 나쁘게 일을 겪다',
    en: 'to understand a situation in the wrong way; also, to be unlucky in a situation you cannot control',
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
  }
];
