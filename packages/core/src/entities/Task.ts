export class Task {

    readonly id: string;

    readonly type: string;

    status: TaskStatus;

    error?: string;

    startedAt?: Date;

    finishedAt?: Date;

    start() {

        this.status = TaskStatus.RUNNING;

        this.startedAt = new Date();

    }

    complete() {

        this.status = TaskStatus.SUCCESS;

        this.finishedAt = new Date();

    }

    fail(message: string) {

        this.status = TaskStatus.FAILED;

        this.finishedAt = new Date();

        this.error = message;

    }

}