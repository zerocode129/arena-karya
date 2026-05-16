import midtransClient from 'midtrans-client';

let snap = new midtransClient.Snap({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY,
  clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY
});

// Contoh parameter
let parameter = {
  transaction_details: {
    order_id: "PKG-12", // Gabungan prefix dan payment_id
    gross_amount: 150000 
  }
};

const token = await snap.createTransaction(parameter);
// Return token.token ke frontend