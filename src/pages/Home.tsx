import {Link} from "react-router-dom";

export default function Home() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-10 space-y-20">
            {/* Hero Section */}
            <section className="grid lg:grid-cols-[1.1fr,0.9fr] gap-10 items-center">
                <div>
                    <h1 className="text-4xl font-extrabold text-gray-900">
                        굿바이-싱글,<br/> 새로운 인연이 시작되는 곳
                    </h1>
                    <p className="mt-4 text-gray-600 leading-relaxed">
                        단순한 설문을 넘어, 같은 취향과 가치관을 가진 사람들을 연결하는
                        커뮤니티입니다. 싱글의 삶을 더 즐겁고 풍요롭게 만들어보세요.
                    </p>
                    <div className="mt-6">
                        <Link
                            to="/surveys"
                            className="inline-block rounded-lg bg-pink-600 px-5 py-2.5 text-white font-semibold hover:bg-pink-700"
                        >
                            설문 시작하기
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col gap-3">
                    <img
                        src="/images/squid1.jpg"
                        alt="커뮤니티 활동 이미지"
                        className="rounded-xl shadow-md object-cover h-56 w-full"
                    />
                    <img
                        src="/images/squid2.jpg"
                        alt="소개 이미지"
                        className="rounded-xl shadow-md object-cover h-56 w-full"
                    />
                </div>
            </section>

            {/* About Section */}
            <section>
                <h2 className="text-2xl font-bold mb-3">굿싱이란?</h2>
                <p className="text-gray-700 leading-relaxed">
                    굿싱(굿바이-싱글)은 30~50대 싱글들을 위한 커뮤니티로,
                    취미활동과 소모임, 온라인 교류를 통해 싱글들의 삶의 질을 높이는 것을 목표로 합니다.
                    다양한 배경의 사람들이 서로의 이야기를 나누고, 친구 또는 인연을 찾을 수 있는 따뜻한 공간이에요.
                </p>
            </section>

            {/* Highlights Section */}
            <section>
                <h2 className="text-2xl font-bold mb-6">굿싱에서 할 수 있는 일</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                        {title: "취미 모임", desc: "등산·캠핑·골프 등 오프라인 모임 참여"},
                        {title: "설문 매칭", desc: "3분 설문으로 나와 맞는 사람 추천"},
                        {title: "온라인 커뮤니티", desc: "일상과 고민을 공유하며 소통"},
                        {title: "이벤트", desc: "정기 오프라인 파티와 봉사활동"},
                    ].map((i) => (
                        <div
                            key={i.title}
                            className="rounded-xl border p-5 hover:shadow-md transition"
                        >
                            <h3 className="font-semibold text-lg">{i.title}</h3>
                            <p className="mt-2 text-sm text-gray-600">{i.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section
                className="rounded-2xl bg-gradient-to-r from-pink-600 to-rose-500 px-6 py-10 text-white text-center">
                <h2 className="text-3xl font-bold">새로문 만남을 시작해보세요</h2>
                <p className="mt-3 text-pink-100">
                    커뮤니티를 통해 나와 어울리는 사람을 만나보세요.
                </p>
                <div className="mt-5">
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
        </div>
    );
}
