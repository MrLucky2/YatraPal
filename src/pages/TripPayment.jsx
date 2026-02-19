export default function TripPayment() {
  return (
    <div className="form-container">
      <h2>Trip Confirmation Payment</h2>
      <p>Please complete the payment to publish your trip.</p>

      <div style={{marginTop:"20px"}}>
        <button className="primary-btn">Pay with UPI</button>
        <button className="primary-btn" style={{marginTop:"10px"}}>Pay with Card</button>
      </div>

      <p className="small-text" style={{marginTop:"15px"}}>
        Secure payment gateway integration coming soon.
      </p>
    </div>
  );
}
