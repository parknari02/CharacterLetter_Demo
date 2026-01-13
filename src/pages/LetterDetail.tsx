function LetterDetail() {
  return (
    <div className="min-h-screen bg-white p-5 flex flex-col items-center justify-center">
      {/* 편지지 */}
      <div className="relative">
        <img
          src="/letter3.jpeg"
          alt="편지지"
          className="w-full h-full object-cover rounded shadow-xl"
        />
        <div
          className="absolute top-[5%] left-[10%] right-[10%] bottom-[10%] text-gray-800 leading-relaxed overflow-hidden"
          style={{ fontFamily: '"East Sea Dokdo", cursive'}}
        >
          <p className="text-2xl mb-5 text-slate-700">
            사랑하는 친구에게,
          </p>
          <p className="text-xl text-left mb-8">
            오랜만이야! 잘 지내고 있지?
            <br /><br />
            요즘 날씨가 많이 추워졌는데, 감기 조심해.
            항상 네 건강이 걱정돼.
            <br /><br />
            우리 마지막으로 만났던 게 벌써 한 달 전이네.
            시간이 정말 빠르게 지나가는 것 같아.
            <br /><br />
            다음 주에 시간 되면 같이 맛있는 거 먹으러 가자!
            네가 좋아하는 파스타 집 새로 생겼다던데,
            거기 한번 가보는 거 어때?
            <br /><br />
            항상 응원하고 있어.
            힘든 일 있으면 언제든 연락해!
          </p>
          <p className="text-right text-lg text-slate-700">
            2025년 1월 13일
            <br />
            너의 친구가
          </p>
        </div>
      </div>
    </div>
  )
}

export default LetterDetail
