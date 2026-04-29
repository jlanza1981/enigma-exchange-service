describe("Exchange", () => {
  it("test", () => {
    const exchanges = [
      {
        getdestinationDetailsExchange: () => {
          return {
            amountCredit: 100,
          };
        },
      },
      {
        getdestinationDetailsExchange: () => {
          return {
            amountCredit: 200,
          };
        },
      },
      {
        getdestinationDetailsExchange: () => {
          return {
            amountCredit: 200,
          };
        },
      },
    ];

    const amount = 400;
    let amountDebit = amount;

    function exchangeToExecute(elemento) {
      if (
        !(
          Number(amountDebit) <=
          Number(elemento.getdestinationDetailsExchange().amountCredit)
        )
      ) {
        amountDebit -= elemento.getdestinationDetailsExchange().amountCredit;
        return elemento;
      }
    }

    /*for (const value of exchanges) {
                                                                  if (amountDebit <= value.getdestinationDetailsExchange().amountCredit) {
                                                                  }
                                                                }*/
    exchanges.filter((elemento) => {
      if (
        !(
          Number(amountDebit) <=
          Number(elemento.getdestinationDetailsExchange().amountCredit)
        )
      ) {
        amountDebit -= elemento.getdestinationDetailsExchange().amountCredit;
        return elemento;
      }
    });
    /*const exchangeToExecute = exchanges.filter((e) => {
                                                                                                          if (amountDebit <= e.getdestinationDetailsExchange().amountCredit) {
                                                                                                            amountDebit -= e.getdestinationDetailsExchange().amountCredit;
                                                                                                            return e;
                                                                                                          }
                                                                                                        });*/

    console.log(exchangeToExecute);
  });
});
