$(document).ready(function() {
  // Initialize character limit from dropdown
  let maxChars = parseInt($('#platformSelect').val(), 10);
  $('#charLimit').text(maxChars);

  $('#platformSelect').change(function() {
    maxChars = parseInt($(this).val(), 10);
    $('#charLimit').text(maxChars);
    updateCharCount();
  });

  $('#inputText').on('input', updateCharCount);

  function updateCharCount() {
    const text = $('#inputText').val();
    const charCount = text.length;
    const $charCountSpan = $('#charCount');

    $charCountSpan.text(charCount);
    $charCountSpan.removeClass('warning limitReached');

    if (charCount > maxChars) {
      // Trim text to maxChars
      $('#inputText').val(text.substring(0, maxChars));
      $charCountSpan.text(maxChars);
      $charCountSpan.addClass('limitReached');
    }
    else if (charCount >= maxChars - 5) {
      $charCountSpan.addClass('warning');
    } 
  }
});
