export class Source {

    readonly id?: string;

    readonly notebookId?: string;

    readonly type: SourceType;

    readonly metadata: SourceMetadata;

    status: SourceStatus;

    failureReason?: string;

    constructor(...) {

        ...

        this.status = SourceStatus.UPLOADED;

    }

    beginParsing() {

        if (this.status !== SourceStatus.UPLOADED)
            throw new DomainError("Invalid transition");

        this.status = SourceStatus.PARSING;

    }

    parsed() {

        if (this.status !== SourceStatus.PARSING)
            throw new DomainError("Invalid transition");

        this.status = SourceStatus.PARSED;

    }

    beginChunking() {

        if (this.status !== SourceStatus.PARSED)
            throw new DomainError("Invalid transition");

        this.status = SourceStatus.CHUNKING;

    }

    beginEmbedding() {

        if (this.status !== SourceStatus.CHUNKING)
            throw new DomainError("Invalid transition");

        this.status = SourceStatus.EMBEDDING;

    }

    ready() {

        if (this.status !== SourceStatus.EMBEDDING)
            throw new DomainError("Invalid transition");

        this.status = SourceStatus.READY;

    }

    fail(reason: string) {

        this.status = SourceStatus.FAILED;

        this.failureReason = reason;

    }

}