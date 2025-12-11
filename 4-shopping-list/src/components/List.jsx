import Item from "./Item";

function List({items, onDeleteItem, onUpdateItem}) {
  return <>
    {
      items.length > 0 ? (
        <div className="list">
          <ul>
            { items.map((i, index) => (<Item item={i} key={index} onDeleteItem={onDeleteItem} onUpdateItem={onUpdateItem} />)) }
          </ul>
        </div>
      ): 
      <p className="list">Sepette Ürün Yok</p>
  }
  </>;
}

export default List;