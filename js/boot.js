/* Starts the app: the last script, everything else is already loaded. */
showTab(state.tab);
refresh();
if (!state.onboarded) flow.open('onb-lang');
