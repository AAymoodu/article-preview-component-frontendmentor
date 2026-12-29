

     // const template = document.querySelector('[data-popover_part="part1"]')
      const template = document.querySelector("#for_Popover");
      // console.log(template);

      tippy("#share-button", {
        trigger: 'click',
        interactive: true,
        content: template.innerHTML,
        // content: '<div data-popover_part="part1"><span>Share</span><img src="./images/icon-facebook.svg" alt="facebook" /><img src="./images/icon-twitter.svg" alt="twitter" /><img src="./images/icon-pinterest.svg" alt="pinterest" /> </div>',
        allowHTML: true,
      });
