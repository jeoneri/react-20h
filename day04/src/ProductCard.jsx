const ProductCard = ({ name, price, soldOut }) => {
    return (
        <div className="card">
            <h2>{name}</h2>
            <p>{price.toLocaleString()}원</p>
            <p>{soldOut ? "품절" : "구매 가능"}</p>
        </div>
    );
};

export default ProductCard;