// External News Data
// thumbnail이 없으면 자동으로 생성됩니다
const externalNewsData = [
    {
        url: 'https://www.unist.ac.kr/unist/center/press.do?mode=view&articleNo=312639',
        title: '전 지구 식물 광합성량을 시간 단위로 추정하는 AI 개발',
        titleEn: 'AI that estimates global plant photosynthesis hour by hour',
        thumbnail: 'external-news/adapt-gpp-2026-profiles.jpg',
        thumbnailObjectPosition: 'center center',
        outlet: 'UNIST News Center',
        outletKo: 'UNIST 뉴스센터',
        date: '2026.12.22',
        relatedLink: {
            href: 'https://doi.org/10.1016/j.isprsjprs.2026.09.024',
            labelEn: 'ADAPT-GPP paper (ISPRS JPRS)',
            labelKo: 'ADAPT-GPP 논문 (ISPRS JPRS)',
        },
        coverage: [
            {
                outlet: 'Yonhap News',
                outletKo: '연합뉴스',
                url: 'https://www.yna.co.kr/view/AKR20261222087600057',
            },
            {
                outlet: 'Newsis',
                outletKo: '뉴시스',
                url: 'https://www.newsis.com/view/NISX20261222_0003918641',
            },
            {
                outlet: 'News1',
                outletKo: '뉴스1',
                url: 'https://www.news1.kr/local/ulsan/6394836',
            },
            {
                outlet: 'Dongascience',
                outletKo: '동아사이언스',
                url: 'https://www.dongascience.com/ko/news/81517',
            },
            {
                outlet: 'Chosun Biz',
                outletKo: '조선비즈',
                url: 'https://biz.chosun.com/science-chosun/science/2026/12/22/ALBE5NYL3FAEDFYRMTGWOXPVFA/',
            },
            {
                outlet: 'Seoul Economic Daily',
                outletKo: '서울경제',
                url: 'https://www.sedaily.com/article/20129550',
            },
            {
                outlet: 'Kookmin Ilbo',
                outletKo: '국민일보',
                url: 'https://www.kmib.co.kr/article/20261222500130',
            },
            {
                outlet: 'Asia Economy',
                outletKo: '아시아경제',
                url: 'https://www.asiae.co.kr/article/2026122209031550906',
            },
            {
                outlet: 'No Cut News',
                outletKo: '노컷뉴스',
                url: 'https://www.nocutnews.co.kr/news/6625384',
            },
            {
                outlet: 'Bridge Economy',
                outletKo: '브릿지경제',
                url: 'https://www.viva100.com/article/20261222501175',
            },
            {
                outlet: 'Newstree',
                outletKo: '뉴스트리',
                url: 'https://www.newstree.kr/article/view/ntr202612220005',
            },
            {
                outlet: 'AI Times',
                outletKo: '인공지능신문',
                url: 'https://www.aitimes.kr/news/articleView.html?idxno=43349',
            },
            {
                outlet: 'Veritas Alpha',
                outletKo: '베리타스알파',
                url: 'https://www.veritas-a.com/news/articleView.html?idxno=644355',
            },
            {
                outlet: 'Ulsan Press',
                outletKo: '울산신문',
                url: 'https://www.ulsanpress.net/news/articleView.html?idxno=589591',
            },
            {
                outlet: 'CWN News',
                outletKo: 'CWN뉴스',
                url: 'https://www.cwn.kr/news/articleView.html?idxno=64807',
            },
            {
                outlet: 'Patent News',
                outletKo: '특허뉴스',
                url: 'http://m.e-patentnews.com/16252',
            },
            {
                outlet: 'e-Environment & Landscape',
                outletKo: 'e-환경과조경',
                url: 'https://www.lak.co.kr/news/boardview.php?id=24622',
            },
        ],
    },
    {
        url: 'https://www.unist.ac.kr/unist/center/community.do?mode=view&articleNo=312454',
        title: '“산사태 피해, 위성으로 한눈에” UNIST 대학원생, 스페이스 해커톤 대상',
        titleEn:
            '“Landslide damage at a glance from space” — UNIST graduate student wins 2026 Space Hackathon grand prize',
        thumbnail: 'external-news/space-hackathon-2026-unist.jpg',
        outlet: 'UNIST News Center',
        outletKo: 'UNIST 뉴스센터',
        date: '2026.12.16',
        coverage: [
            {
                outlet: 'White News',
                outletKo: '화이트뉴스',
                url: 'https://www.whitenews.kr/news/articleView.html?idxno=13645',
            },
            {
                outlet: 'THE SCALEUP',
                outletKo: '더스케일업',
                url: 'https://www.thescaleup.co.kr/news/articleView.html?idxno=1584',
            },
            {
                outlet: 'Yonhap News',
                outletKo: '연합뉴스',
                url: 'https://www.yna.co.kr/view/AKR20261126183400017',
            },
            {
                outlet: 'Veritas Alpha',
                outletKo: '베리타스알파',
                url: 'https://www.veritas-a.com/news/articleView.html?idxno=640193',
            },
            {
                outlet: 'E-News Today',
                outletKo: '이뉴스투데이',
                url: 'https://www.enewstoday.co.kr/news/articleView.html?idxno=2498956',
            },
            {
                outlet: 'Hankyung Ilbo',
                outletKo: '한경일보',
                url: 'https://www.hkilbo.kr/news/articleView.html?idxno=147454',
            },
            {
                outlet: 'Gyeongsang National University',
                outletKo: '경상국립대학교',
                url: 'https://www.gnu.ac.kr/main/na/ntt/selectNttInfo.do?mi=1289&nttSn=9604901',
            },
            {
                outlet: 'NDN News',
                outletKo: '엔디엔뉴스',
                url: 'https://www.ndnnews.co.kr/news/articleView.html?idxno=1140084',
            },
        ],
    },
    {
        url: 'https://web.archive.org/web/20260117134945/https://news.unist.ac.kr/kor/20250601/',
        title: '[UNIST뉴스] 시간 단위로 광합성량을 예측하는 AI 모델 개발',
        titleEn: 'AI model developed to predict photosynthesis on an hourly basis',
        thumbnail: 'external-news/unist-news1.jpg',
        outlet: 'UNIST News',
        outletKo: 'UNIST 뉴스',
        date: '2025.06.02',
        coverage: [
            {
                outlet: 'Yonhap News',
                outletKo: '연합뉴스',
                url: 'https://www.yna.co.kr/view/AKR20250601028100057'
            },
            {
                outlet: 'Dongascience',
                outletKo: '동아사이언스',
                url: 'https://www.dongascience.com/ko/news/72008'
            },
            {
                outlet: 'Seoul Shinmun',
                outletKo: '서울신문',
                url: 'https://www.seoul.co.kr/news/society/2025/06/01/20250601500045'
            },
            {
                outlet: 'Asia Economy',
                outletKo: '아시아경제',
                url: 'https://www.asiae.co.kr/article/2025060114423795716'
            },
            {
                outlet: 'Busan Ilbo',
                outletKo: '부산일보',
                url: 'https://www.busan.com/view/busan/view.php?code=2025060109394761056'
            }
        ]
    },
    {
        url: 'https://web.archive.org/web/20260415201108/https://news.unist.ac.kr/kor/20241213-2/',
        title: '[UNIST뉴스] 임정호 교수팀, 환경·인공지능 연구로 수상 릴레이',
        titleEn:
            "Prof. Jungho Im's team on an award streak in environmental and AI research",
        thumbnail: 'external-news/unist-news2.jpg',
        outlet: 'UNIST News',
        outletKo: 'UNIST 뉴스',
        date: '2024.12.13'
    }
];