// ── default export ────────────────────────────────────
// 이 파일의 "주인공" 1개. import할 때 중괄호 없이, 이름 자유.
//
// import 두 종류가 한 줄에 섞인 모습에 주목:
//   import Item, { initialItems } from '...'
//          └ default      └ named (중괄호)
import { Item } from './Item'                  // named import (중괄호 O)
import { initialItems, owner } from './data'   // named 여러 개를 한 번에

export default function PackingList() {
    return (
        <section>
            <h1 className="text-xl font-bold">{owner}'s Packing List</h1>
            <ul>
                {initialItems.map((item) => (
                    // key는 React가 리스트 항목을 구분하는 표식 (Vue의 :key와 동일)
                    <Item key={item.name} name={item.name} isPacked={item.isPacked} />
                ))}
            </ul>
        </section>
    )
}
