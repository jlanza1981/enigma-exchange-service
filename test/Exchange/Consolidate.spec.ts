describe("consolidate", () => {
  it("should be true", () => {
    // buscar en la db todos los exchange pendientes.
    const exchanges = [
      {
        amountBase: 0.5,
        clientId: "9cfc8b87-1f68-44d2-ab7b-ec2fcac0a27c",
        destinationDetails: {
          assetCode: "USD",
          amountCredit: 21545.95698099,
          precio: 43091.91396199,
        },
        exchangeId: "EX170653114420543MK",
        initialPrice: 43104.03489092,
        instrument: "BTC-USD",
        sourceDetails: {
          assetCode: "BTC",
          amountDebit: 0.5,
        },
        status: "PENDING",
        type: "sell",
        id: "65b7ea719fd0f3200c4f37ef",
      },
      {
        amountBase: 200,
        clientId: "9cfc8b87-1f68-44d2-ab7b-ec2fcac0a27c",
        destinationDetails: {
          assetCode: "ETH",
          amountCredit: 0.08698724,
          precio: 2299.09754689,
        },
        exchangeId: "EX17065311446807MN",
        initialPrice: 2300.58408821,
        instrument: "ETH-USD",
        sourceDetails: {
          assetCode: "USD",
          amountDebit: 200,
        },
        status: "PENDING",
        type: "buy",
        id: "65b7dcdca8c52f2e4d919d37",
      },
      {
        amountBase: 0.2,
        clientId: "9cfc8b87-1f68-44d2-ab7b-ec2fcac0a27c",
        destinationDetails: {
          assetCode: "USD",
          amountCredit: 459.8166145,
          precio: 2299.0830725,
        },
        exchangeId: "EX17065311446806MK",
        initialPrice: 2301.77600318,
        instrument: "ETH-USD",
        sourceDetails: {
          assetCode: "ETH",
          amountDebit: 0.2,
        },
        status: "PENDING",
        type: "sell",
        id: "65b7dc3b5d883b8a74a42c20",
      },
    ];

    // LLamar a enigma para obtener todos los trades pendientes
    const responseEnigma = {
      unsettled_trades: [
        {
          product: "BTC-USD",
          legs: {
            BTC: {
              amount: -0.5,
              amount_usd: -21545.96,
            },
            USD: {
              amount: 21545.96,
              amount_usd: 21545.96,
            },
          },
          trade_collection: "0285a1d3-bed2-11ee-8c4f-121ab443b40b",
          trades: 1,
        },
        {
          product: "ETH-USD",
          legs: {
            ETH: {
              amount: -0.11301276,
              amount_usd: -259.83,
            },
            USD: {
              amount: 259.82,
              amount_usd: 259.83,
            },
          },
          trade_collection: "6b0a03a8-beca-11ee-8c4f-121ab443b40b",
          trades: 2,
        },
      ],
      is_partial: false,
    };

    // Crear un objecto totalizando asset por destination y source y genera un campo total donde resta destination - source

    const x = [
      {
        assetCode: "ETH",
        amountDestination: 0.08698724,
        amountSource: 0.2,
        total: 0.11301276,
      },
      {
        assetCode: "USD",
        amountDestination: 22005.77,
        amountSource: 200,
        total: 21805.77,
      },
      {
        assetCode: "BTC",
        amountDestination: 0,
        amountSource: 0.5,
        total: 0.00001162,
      },
    ];

    // Crea un obejto con el total de cada asset, sumando unicamente el amount.
    const enigma = {
      BTC: 0.5,
      ETH: 0.11301276,
      USD: 21805.78,
    };
    // SOURCE - DESTINATION

    // si ASSETCODE !== USD  DESTINATION - SOURCE

    // Si tengo crypto y quiero USD, vendo.
    // Si tengo USD y quiero crypto, compro.

    let auxAssetCodeDestination = "";
    let auxAssetCodeSource = "";
    let auxAmountDestination = 0;
    let axuAmountSource = 0;

    for (const exchange of exchanges) {
      if (auxAssetCodeDestination === "" && auxAssetCodeSource === "") {
        auxAssetCodeDestination = exchange.destinationDetails.assetCode;
        auxAssetCodeSource = exchange.sourceDetails.assetCode;

        axuAmountSource = exchange.sourceDetails.amountDebit;
        auxAmountDestination = exchange.destinationDetails.amountCredit;
      }

      if (auxAssetCodeDestination === exchange.destinationDetails.assetCode) {
        auxAmountDestination += exchange.destinationDetails.amountCredit;
      }

      if (auxAssetCodeSource === exchange.sourceDetails.assetCode) {
        axuAmountSource += exchange.sourceDetails.amountDebit;
      }
    }
  });
});
