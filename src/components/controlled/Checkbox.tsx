import { useRef } from "react";

export default function Checkbox() {
  const privacyRef = useRef<HTMLInputElement>(null);
  const termsRef = useRef<HTMLInputElement>(null);
  const fruitsRef = useRef<HTMLInputElement[]>([]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const selectfruits = fruitsRef.current
      .filter((fruit) => fruit.checked)
      .map((fruit) => fruit.value);

    console.log(selectfruits);

    const privacy = privacyRef.current?.checked;
    if (!privacy) {
      alert("개인정보 동의를 해주세요.");
      return;
    }
    const terms = termsRef.current?.checked;
    if (!terms) {
      alert("약관동의에 동의해주세요.");
      return;
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <input type="checkbox" ref={privacyRef} />
          <label>개인정보 동의</label>
        </div>
        <div>
          <input type="checkbox" ref={termsRef} />
          <label>약관동의</label>
        </div>
        <div>
          <input
            type="checkbox"
            value={"사과"}
            ref={(el) => {
              fruitsRef.current[0] = el!;
            }}
          />
          <label>사과과</label>
        </div>
        <div>
          <input
            type="checkbox"
            value={"바나나"}
            ref={(el) => {
              fruitsRef.current[1] = el!;
            }}
          />
          <label>바나나나</label>
        </div>
        <div>
          <input
            type="checkbox"
            value={"오렌지"}
            ref={(el) => {
              fruitsRef.current[2] = el!;
            }}
          />
          <label>오렌지</label>
        </div>
        <button type="submit">submit</button>
      </form>
    </>
  );
}
