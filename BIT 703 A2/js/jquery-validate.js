// jQuery form validations

(function($){
  $(function(){
    // Newsletter forms for the index, shop pages
    $('#newsletterForm, #shopNewsletter').on('submit', function(e){
      e.preventDefault();
      const $email = $(this).find("input[type='email']");
      const emailVal = ($email.val()||'').trim();
      const emailOk = /^\S+@\S+\.\S+$/.test(emailVal);
      if(!emailOk){ alert('Please enter a valid email address.'); $email.focus(); return false; }
      alert('Thank you! You have been subscribed.');
      $email.val('');
      return false;
    });

    // Shipping form validation on checkout page
    const $shipForm = $('#shippingForm');
    if($shipForm.length){
      $shipForm.on('submit', function(e){
        e.preventDefault();
        e.stopImmediatePropagation();
        const $f = $(this);
        function req(name){ return ($f.find(`[name='${name}']`).val()||'').trim().length>0; }
        const postalOk = /^[A-Za-z0-9 -]{3,10}$/.test(($f.find("[name='postal']").val()||'').trim());
        const phoneOk = /^[0-9+ -]{7,20}$/.test(($f.find("[name='phone']").val()||'').trim());
        if(!(req('firstName') && req('lastName') && req('address1') && req('country') && req('city') && postalOk && phoneOk)){
          alert('Please complete all required fields with valid values.');
          return false;
        }
        if(window.proceedToPayment){
          e.stopImmediatePropagation();
          window.proceedToPayment({ preventDefault: function(){}, target: $f.get(0) });
        }
        return false;
      });
    }
  });
})(jQuery);
