function Summary({items}) {
  const itemsCount = items.length;
  const completedItemsCounts = items.filter(item => item.completed).length;

  return (
    <footer className="summary">
      {itemsCount === completedItemsCounts ? 
        <p>Tebrikler! Tüm ürünleri aldınız.</p> : 
        <p>Sepetinizdeki {itemsCount} üründen {completedItemsCounts} tanesini aldınız.</p>
      }
    </footer>
  );
}

export default Summary;