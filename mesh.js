class TrackMesh {
    constructor(config) {
        this.rows = config.rows;
        this.cols = config.cols;
        this.start = config.start;
        this.end = config.end;
        this.rowCounts = config.rowCounts;
        this.colCounts = config.colCounts;
        this.trackPath = config.trackPath;

        this.trackMap = new Map(
            this.trackPath.map(cell => [
                this.coordKey(cell.row, cell.col),
                cell
            ])
        );

        this.cellWidth = width / this.cols - 10;
        this.cellHeight = height / this.rows - 10;
        console.log('cellWidth',this.cellWidth, 'cellHeight',this.cellHeight)

        this.cellSize = Math.min(
            this.cellWidth,
            this.cellHeight
        )
        console.log('cellSize',this.cellSize)

    }

    coordKey(row, col) {
        return `${row},${col}`;
    }

    hasTrack(row, col) {
        return this.trackMap.has(this.coordKey(row, col));
    }

    getTrack(row, col) {
        return this.trackMap.get(this.coordKey(row, col));
    }

    layTrack() {
        for (const track of this.trackPath) {
            // console.log(track.col, track.row, track.direction)
            // square((track.col - 1) * this.cellSize, (track.row - 1) * this.cellSize, this.cellSize)
            if (track.type == "CURVE") {
                let cell = new Track('curve', this.cellSize);
                if (track.direction == "LEFTFROMDOWN" || track.direction == "DOWNFROMLEFT") {
                    // 90 degrees counter-clockwise
                    cell.build((track.col - 1) * this.cellSize + this.cellSize / 2, (track.row - 1) * this.cellSize + this.cellSize / 2, -HALF_PI)
                }
                if (track.direction == "LEFTFROMUP" || track.direction == "UPFROMLEFT") {
                    // 90 degrees counter-clockwise
                    cell.build((track.col - 1) * this.cellSize + this.cellSize / 2, (track.row - 1) * this.cellSize + this.cellSize / 2, 0)
                }
                if (track.direction == "UPFROMRIGHT" || track.direction == "RIGHTFROMUP") {
                    // 90 degrees clockwise
                    cell.build((track.col - 1) * this.cellSize + this.cellSize / 2, (track.row - 1) * this.cellSize + this.cellSize / 2, HALF_PI)
                }
                if (track.direction == "DOWNFROMRIGHT" || track.direction == "RIGHTFROMDOWN") {
                    // 180 degrees clockwise or counter-clockwise
                    cell.build((track.col - 1) * this.cellSize + this.cellSize / 2, (track.row - 1) * this.cellSize + this.cellSize / 2, PI)
                }
            }
            if (track.type == "STRAIGHT") {
                let cell = new Track('straight', this.cellSize);
                if (track.direction == "LEFT" || track.direction == "RIGHT") {
                    cell.build((track.col - 1) * this.cellSize + this.cellSize / 2, (track.row - 1) * this.cellSize + this.cellSize / 2, HALF_PI)
                }
                if (track.direction == "UP" || track.direction == "DOWN") {
                    cell.build((track.col - 1) * this.cellSize + this.cellSize / 2, (track.row - 1) * this.cellSize + this.cellSize / 2, 0)
                }
            }
        }
    }
    showMesh() {
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                // noFill();
                strokeWeight(1)
                square(c * this.cellSize, r * this.cellSize, this.cellSize)
            }
        }
    }

    showCounts() {
        for (let r = 0; r < this.rows; r++) {
            textSize(36)
            text(this.rowCounts[r], this.cols*this.cellSize + 10, this.cellSize * r + this.cellSize / 2)
        }
        for (let c = 0; c < this.cols; c++) {
            textSize(36)
            text(this.colCounts[c], this.cellSize * c + this.cellSize / 2, this.rows*this.cellSize+ 40)
        }
    }
    
    getNeighbors(row, col) {
        const neighbors = [];

        if (this.hasTrack(row, col)) {
            if (row > 1) neighbors.push({ row: row - 1, col });
            if (row < this.rows) neighbors.push({ row: row + 1, col });
            if (col > 1) neighbors.push({ row, col: col - 1 });
            if (col < this.cols) neighbors.push({ row, col: col + 1 });
            return neighbors;
        } else
            return "NAT" //not a track

    }

}