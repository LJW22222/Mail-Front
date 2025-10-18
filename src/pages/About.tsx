export default function AboutGoodSing() {
    return (
        <main className="mx-auto max-w-6xl px-4 py-10 space-y-14">
            {/* 헤더 */}
            <section className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr] items-center">
                <div>
          <span className="inline-block rounded-full bg-pink-100 text-pink-700 px-3 py-1 text-xs font-semibold">
            소개
          </span>
                    <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-gray-900">
                        굿싱(굿바이싱글) — 싱글들의 따뜻한 커뮤니티
                    </h1>
                    <p className="mt-4 text-gray-600">
                        굿싱은 30~50대 싱글들이 취미와 공감을 나누며 삶의 질을 높이는 온라인
                        커뮤니티입니다. 미혼 및 돌싱 회원들이 서로를 이해하고, 새로운
                        인연을 만들어가는 따뜻한 공간이에요.
                    </p>
                    <div className="mt-6 flex gap-3">
                        {/*<Link*/}
                        {/*    to="/surveys"*/}
                        {/*    className="rounded-lg bg-pink-600 px-4 py-2 text-white hover:bg-pink-700"*/}
                        {/*>*/}
                        {/*    커뮤니티 둘러보기*/}
                        {/*</Link>*/}
                        <a
                            href="#activities"
                            className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
                        >
                            주요 활동 보기
                        </a>
                    </div>
                </div>
                <div className="flex flex-col gap-3">
                    <img
                        src="/images/goodsing-1.jpg"
                        alt="굿싱 커뮤니티 이미지 1"
                        className="rounded-xl shadow object-cover h-52 w-full"
                    />
                    <img
                        src="/images/goodsing-2.jpg"
                        alt="굿싱 커뮤니티 이미지 2"
                        className="rounded-xl shadow object-cover h-52 w-full"
                    />
                </div>
            </section>

            {/* 배경 */}
            <section aria-labelledby="history">
                <h2 id="history" className="text-2xl font-bold">
                    1. 역사 및 배경
                </h2>
                <p className="mt-3 text-gray-700 leading-relaxed">
                    굿싱은 2000년대 초반, 싱글들의 삶을 공유하고 교류할 공간이 필요하다는
                    공감대에서 시작되었습니다. 소수의 회원으로 출발했지만, 활발한 오프라인
                    모임과 온라인 활동으로 현재는 수만 명이 함께하는 대표적인 싱글
                    커뮤니티로 성장했습니다.
                </p>
            </section>

            {/* 목적 */}
            <section aria-labelledby="vision">
                <h2 id="vision" className="text-2xl font-bold">
                    2. 목적 및 비전
                </h2>
                <p className="mt-3 text-gray-700 leading-relaxed">
                    굿싱의 목표는 단순한 만남을 넘어서, 같은 고민과 관심사를 가진 사람들이
                    서로에게 위로와 영감을 주는 것입니다. 취미, 봉사, 독서 등 건전한
                    활동을 통해 새로운 친구와 동반자를 만날 수 있도록 돕습니다.
                </p>
            </section>

            {/* 주요 활동 */}
            <section id="activities" aria-labelledby="activities">
                <h2 id="activities" className="text-2xl font-bold">
                    3. 주요 활동
                </h2>
                <div className="mt-5 grid gap-4 md:grid-cols-3">
                    {[
                        {
                            title: "취미 모임",
                            desc: "골프, 등산, 캠핑, 볼링, 봉사활동 등 다양한 취미 모임이 활발히 운영됩니다.",
                        },
                        {
                            title: "정기 이벤트",
                            desc: "연 1~2회 유명 MC와 함께하는 특별 모임 및 각종 파티, 워크숍이 개최됩니다.",
                        },
                        {
                            title: "온라인 포럼",
                            desc: "연애, 직장, 재테크 등 다양한 주제로 회원들이 자유롭게 소통합니다.",
                        },
                    ].map((item) => (
                        <div key={item.title} className="rounded-xl border p-4 shadow-sm">
                            <h3 className="font-semibold text-lg">{item.title}</h3>
                            <p className="mt-2 text-sm text-gray-600">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 운영 */}
            <section aria-labelledby="manage">
                <h2 id="manage" className="text-2xl font-bold">
                    4. 운영 및 관리
                </h2>
                <p className="mt-3 text-gray-700 leading-relaxed">
                    굿싱은 회원들의 자발적인 참여를 기반으로 운영됩니다. 각 모임은
                    회원들이 직접 기획하며, 운영진은 활동을 지원하고 카페 규칙을
                    관리합니다. 모든 구성원들이 안전하고 즐겁게 교류할 수 있도록
                    상호존중의 문화를 유지하고 있습니다.
                </p>
            </section>

            {/* 가입 */}
            <section aria-labelledby="join">
                <h2 id="join" className="text-2xl font-bold">
                    5. 가입 및 참여
                </h2>
                <p className="mt-3 text-gray-700 leading-relaxed">
                    네이버 카페를 통해 가입할 수 있으며, 간단한 신청서를 작성하면 됩니다.
                    가입 후에는 초보 회원을 위한 가이드와 멘토링을 통해 쉽게 적응할 수
                    있습니다.
                </p>
            </section>

            {/* 문화 */}
            <section aria-labelledby="culture">
                <h2 id="culture" className="text-2xl font-bold">
                    6. 커뮤니티 문화
                </h2>
                <p className="mt-3 text-gray-700 leading-relaxed">
                    굿싱은 “존중과 배려”를 바탕으로 운영됩니다. 다양한 배경의 사람들이
                    모여 서로의 이야기를 공감하고 위로하며, 긍정적인 에너지를 나누는
                    따뜻한 문화를 지향합니다.
                </p>
            </section>

            {/* 평가 */}
            <section aria-labelledby="review">
                <h2 id="review" className="text-2xl font-bold">
                    7. 외부 평가 및 비전
                </h2>
                <p className="mt-3 text-gray-700 leading-relaxed">
                    굿싱은 싱글들의 교류를 활성화한 대표적인 플랫폼으로 평가받습니다.
                    일부에서는 연령층 편중 등의 비판이 있으나, 여전히 많은 사람들이
                    새로운 기회를 얻고 긍정적인 경험을 쌓는 공간으로 자리잡았습니다.
                </p>
            </section>

            {/* CTA */}
            <section className="rounded-2xl bg-gradient-to-r from-pink-600 to-rose-500 px-6 py-8 text-white">
                <h2 className="text-2xl font-bold">싱글과 작별할 준비 되셨나요?</h2>
                <p className="mt-2 text-pink-100">
                    굿싱 커뮤니티에 참여하고, 함께하는 즐거움을 경험해보세요.
                </p>
                <div className="mt-4">
                    <a
                        href="https://cafe.naver.com/dohak27"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block rounded-lg bg-white px-4 py-2 font-semibold text-pink-700 hover:bg-pink-50"
                    >
                        공식 카페 방문하기
                    </a>
                </div>
            </section>
        </main>
    );
}
