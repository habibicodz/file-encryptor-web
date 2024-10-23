export default class FileProgressState {
    public running: boolean;
    public operation: string | null;

    constructor(running: boolean, operation: string | null = null) {
        this.running = running;
        this.operation = operation;
    }

    copy(running: boolean | null = null, operation: string | null = null): FileProgressState {
        this.running = running??this.running;
        this.operation = operation;
        return new FileProgressState(this.running, this.operation);
    }
}