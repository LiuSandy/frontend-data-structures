/**
 * 有限状态机 (Finite State Machine)
 * 
 * 使用示例:
 * const fetchMachine = new StateMachine('idle', {
 *   idle: { FETCH: 'loading' },
 *   loading: { RESOLVE: 'success', REJECT: 'error' },
 *   success: { RESET: 'idle' },
 *   error: { RETRY: 'loading', RESET: 'idle' }
 * });
 * 
 * console.log(fetchMachine.getState()); // 'idle'
 * fetchMachine.transition('FETCH');
 * console.log(fetchMachine.getState()); // 'loading'
 * fetchMachine.transition('RESOLVE');
 * console.log(fetchMachine.getState()); // 'success'
 * 
 * // fetchMachine.transition('FETCH'); // 抛出错误: Invalid action FETCH for state success
 */
class StateMachine {
  constructor(initialState, transitions, onStateChange = null) {
    this.state = initialState;
    this.transitions = transitions;
    this.onStateChange = onStateChange;
  }

  transition(action) {
    const currentStateTransitions = this.transitions[this.state];
    if (currentStateTransitions && currentStateTransitions[action]) {
      const oldState = this.state;
      this.state = currentStateTransitions[action];
      if (typeof this.onStateChange === 'function') {
        this.onStateChange(oldState, this.state);
      }
      return this.state;
    }
    throw new Error(`Invalid action ${action} for state ${this.state}`);
  }

  getState() {
    return this.state;
  }
}
export default StateMachine;
